import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { pathToFileURL } from "url";

/**
 * Local Node.js API bridge for Vite dev & preview servers.
 * Mirrors Netlify / Cloudflare /api/* serverless routes locally without
 * exposing any credentials or server logic to client browser bundles.
 */
function localApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      const reqUrl = (req.url || "").split("?")[0];
      let fnFile = null;
      if (reqUrl === "/api/auth-login") fnFile = "netlify/functions/auth-login.js";
      else if (reqUrl === "/api/auth-verify") fnFile = "netlify/functions/auth-verify.js";
      else if (reqUrl === "/api/submit-enquiry") fnFile = "netlify/functions/submit-enquiry.js";

      if (!fnFile) return next();

      try {
        const chunks = [];
        for await (const chunk of req) {
          chunks.push(chunk);
        }
        const rawBody = Buffer.concat(chunks).toString("utf8");
        const moduleUrl = pathToFileURL(path.resolve(process.cwd(), fnFile)).href;
        const mod = await import(moduleUrl);

        const result = await mod.handler({
          httpMethod: req.method || "GET",
          headers: req.headers || {},
          body: rawBody
        });

        res.statusCode = result.statusCode || 200;
        if (result.headers) {
          for (const [k, v] of Object.entries(result.headers)) {
            res.setHeader(k, v);
          }
        }
        res.end(result.body || "");
      } catch (err) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Authentication endpoint error." }));
      }
    });
  };

  return {
    name: "dineeqr-local-api",
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    }
  };
}

// DineEQR Production Build Configuration with Security Hardening
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    // Prevent source code leakage in production bundles
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          animations: ["framer-motion"],
          icons: ["lucide-react", "qrcode.react"]
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
