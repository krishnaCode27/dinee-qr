/**
 * DineEQR by Black Cardinal — Cloudflare Worker Entry
 * Handles /api/auth-login, /api/auth-verify, /api/submit-enquiry securely
 * on the server side, and delegates all SPA/static assets to env.ASSETS.
 */

const DEFAULT_ADMIN_PASSWORD_HASH =
  "pbkdf2:d43098636838dced9f6afdd07a3f5bbb:100000:a3899814e544db5225b7ff19bf14f895c24a6de63452f23937e2756bc644430f557b90ccf514ecc007143f1db1b80413484397b26448f19b396e1170d3e718fa";

const loginAttempts = new Map();
const enquiryRates = new Map();

function getSecurityHeaders() {
  return {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY"
  };
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(aBytes, bBytes) {
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function getSessionSecretKey(env) {
  const encoder = new TextEncoder();
  let secretBytes;
  if (env.SESSION_SECRET && env.SESSION_SECRET.trim().length >= 32) {
    secretBytes = encoder.encode(env.SESSION_SECRET.trim());
  } else {
    const seed = env.ADMIN_PASSWORD_HASH || env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD_HASH;
    secretBytes = new Uint8Array(
      await crypto.subtle.digest(
        "SHA-256",
        encoder.encode(`dineeqr-blackcardinal-session-key-v1:${seed}`)
      )
    );
  }
  return crypto.subtle.importKey(
    "raw",
    secretBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function createSessionToken(payload, env) {
  const encoder = new TextEncoder();
  const headerB64 = toBase64Url(encoder.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const bodyB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signingInput = encoder.encode(`${headerB64}.${bodyB64}`);
  const key = await getSessionSecretKey(env);
  const sigBuf = await crypto.subtle.sign("HMAC", key, signingInput);
  return `${headerB64}.${bodyB64}.${toBase64Url(new Uint8Array(sigBuf))}`;
}

async function verifySessionToken(token, env) {
  if (!token || typeof token !== "string") return { valid: false, error: "Missing token" };
  const parts = token.split(".");
  if (parts.length !== 3) return { valid: false, error: "Malformed token" };

  const [headerB64, payloadB64, signatureB64] = parts;
  const encoder = new TextEncoder();
  const key = await getSessionSecretKey(env);
  const sigBytes = fromBase64Url(signatureB64);
  const validSig = await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    encoder.encode(`${headerB64}.${payloadB64}`)
  );

  if (!validSig) {
    return { valid: false, error: "Invalid token signature" };
  }

  try {
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < nowSec) {
      return { valid: false, error: "Session token has expired", expired: true };
    }
    return { valid: true, payload };
  } catch {
    return { valid: false, error: "Failed to decode token payload" };
  }
}

async function verifyPassword(enteredPassword, configuredSecret) {
  if (!enteredPassword || !configuredSecret) return false;
  const encoder = new TextEncoder();

  if (typeof configuredSecret === "string" && configuredSecret.startsWith("pbkdf2:")) {
    const parts = configuredSecret.split(":");
    if (parts.length === 4) {
      try {
        const [, saltHex, iterationsStr, hashHex] = parts;
        const iterations = parseInt(iterationsStr, 10) || 100000;
        const salt = hexToBytes(saltHex);
        const expectedBuf = hexToBytes(hashHex);

        const baseKey = await crypto.subtle.importKey(
          "raw",
          encoder.encode(enteredPassword),
          { name: "PBKDF2" },
          false,
          ["deriveBits"]
        );

        const derivedBits = await crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt,
            iterations,
            hash: "SHA-512"
          },
          baseKey,
          expectedBuf.length * 8
        );

        return constantTimeEqual(new Uint8Array(derivedBits), expectedBuf);
      } catch {
        return false;
      }
    }
  }

  const enteredHash = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(String(enteredPassword)))
  );
  const expectedHash = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(String(configuredSecret)))
  );
  return constantTimeEqual(enteredHash, expectedHash);
}

async function verifyUsername(entered, configured) {
  if (!entered || !configured) return false;
  const encoder = new TextEncoder();
  const a = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(String(entered).trim().toLowerCase()))
  );
  const b = new Uint8Array(
    await crypto.subtle.digest("SHA-256", encoder.encode(String(configured).trim().toLowerCase()))
  );
  return constantTimeEqual(a, b);
}

function getClientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown-ip"
  );
}

async function handleAuthLogin(request, env) {
  const headers = getSecurityHeaders();
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
      status: 405,
      headers: { ...headers, Allow: "POST" }
    });
  }

  const ip = getClientIp(request);
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (record?.lockUntil && record.lockUntil > now) {
    const mins = Math.ceil((record.lockUntil - now) / 60000);
    return new Response(
      JSON.stringify({ error: `Too many failed login attempts. Try again in ${mins} minutes.` }),
      { status: 429, headers: { ...headers, "Retry-After": "900" } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON request body." }), {
      status: 400,
      headers
    });
  }

  const { username, password } = body || {};
  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return new Response(JSON.stringify({ error: "Username and password are required." }), {
      status: 400,
      headers
    });
  }

  const configuredUser = env.ADMIN_USERNAME || "admin";
  const configuredPass =
    env.ADMIN_PASSWORD_HASH || env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD_HASH;

  const isUserOk = await verifyUsername(username, configuredUser);
  const isPassOk = await verifyPassword(password, configuredPass);

  if (!isUserOk || !isPassOk) {
    const current = record && now <= record.resetAt
      ? record
      : { attempts: 0, resetAt: now + 15 * 60 * 1000 };
    current.attempts += 1;
    if (current.attempts >= 5) {
      current.lockUntil = now + 15 * 60 * 1000;
    }
    loginAttempts.set(ip, current);

    return new Response(
      JSON.stringify({ error: "Invalid administrator credentials. Please check your username and password." }),
      { status: 401, headers }
    );
  }

  loginAttempts.delete(ip);

  const hours = Math.max(1, Math.min(72, parseInt(env.SESSION_EXPIRY_HOURS, 10) || 8));
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + hours * 3600;

  const token = await createSessionToken(
    { sub: username.trim(), role: "admin", iat: nowSec, exp: expSec },
    env
  );

  return new Response(
    JSON.stringify({
      success: true,
      token,
      expiresAt: expSec * 1000,
      user: { username: configuredUser, role: "admin" }
    }),
    { status: 200, headers }
  );
}

async function handleAuthVerify(request, env) {
  const headers = getSecurityHeaders();
  let token = null;
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    token = authHeader.slice(7).trim();
  } else if (request.method === "POST") {
    try {
      const parsed = await request.json();
      token = parsed?.token;
    } catch {
      // ignore
    }
  }

  if (!token) {
    return new Response(JSON.stringify({ valid: false, error: "No authentication token provided." }), {
      status: 401,
      headers
    });
  }

  const result = await verifySessionToken(token, env);
  if (!result.valid) {
    return new Response(
      JSON.stringify({ valid: false, error: result.error, expired: Boolean(result.expired) }),
      { status: 401, headers }
    );
  }

  return new Response(
    JSON.stringify({
      valid: true,
      user: { username: result.payload.sub, role: result.payload.role || "admin" },
      expiresAt: (result.payload.exp || 0) * 1000
    }),
    { status: 200, headers }
  );
}

async function handleSubmitEnquiry(request) {
  const headers = getSecurityHeaders();
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
      status: 405,
      headers: { ...headers, Allow: "POST" }
    });
  }

  const ip = getClientIp(request);
  const now = Date.now();
  const record = enquiryRates.get(ip) || { count: 0, resetAt: now + 3600 * 1000 };
  if (now > record.resetAt) {
    record.count = 0;
    record.resetAt = now + 3600 * 1000;
  }
  record.count += 1;
  enquiryRates.set(ip, record);
  if (record.count > 10) {
    return new Response(
      JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
      { status: 429, headers }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON request." }), { status: 400, headers });
  }

  if (body?._hp) {
    return new Response(JSON.stringify({ success: true, message: "Enquiry received." }), {
      status: 200,
      headers
    });
  }

  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 100) : "";
  const phone = typeof body?.phone === "string" ? body.phone.replace(/[^0-9+]/g, "").slice(0, 20) : "";
  if (!name || !phone) {
    return new Response(JSON.stringify({ error: "Name and phone are required." }), {
      status: 400,
      headers
    });
  }

  return new Response(
    JSON.stringify({
      success: true,
      message: "Enquiry submitted successfully.",
      data: {
        id: `enq-${Date.now()}`,
        name,
        phone,
        email: typeof body.email === "string" ? body.email.trim().slice(0, 120) : "",
        restaurantName: typeof body.restaurantName === "string" ? body.restaurantName.trim().slice(0, 120) : "",
        message: typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "",
        plan: typeof body.plan === "string" ? body.plan.trim().slice(0, 60) : "General Enquiry",
        status: "New",
        createdAt: new Date().toISOString()
      }
    }),
    { status: 200, headers }
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/auth-login") {
      return handleAuthLogin(request, env);
    }
    if (url.pathname === "/api/auth-verify") {
      return handleAuthVerify(request, env);
    }
    if (url.pathname === "/api/submit-enquiry") {
      return handleSubmitEnquiry(request);
    }

    return env.ASSETS.fetch(request);
  }
};
