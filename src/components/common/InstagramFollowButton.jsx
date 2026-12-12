import React from "react";
import { Instagram, ExternalLink, Sparkles } from "lucide-react";
import { sanitizeInstagramUrl } from "../../utils/security";

/**
 * High-craft animated Instagram Follow CTA button for restaurant menus and landing showcases.
 * Hides automatically when URL is empty or not a valid Instagram profile URL.
 */
export default function InstagramFollowButton({
  url,
  restaurantName = "our restaurant",
  variant = "pill",
  label = "Follow us on Instagram",
  className = ""
}) {
  const safeUrl = sanitizeInstagramUrl(url);
  if (!safeUrl) return null;

  return (
    <a
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} - ${restaurantName} on Instagram (opens in a new tab)`}
      title={`Follow ${restaurantName} on Instagram`}
      className={`dineeqr-insta-cta is-${variant} ${className}`.trim()}
    >
      <span className="dineeqr-insta-glow" aria-hidden="true" />
      <span className="dineeqr-insta-sheen" aria-hidden="true" />
      <span className="dineeqr-insta-icon-badge" aria-hidden="true">
        <Instagram size={variant === "nav" ? 13 : 15} className="dineeqr-insta-icon" />
      </span>
      <span className="dineeqr-insta-label">{label}</span>
      <Sparkles size={13} className="dineeqr-insta-sparkle" aria-hidden="true" />
      {variant !== "nav" && (
        <ExternalLink size={12} className="dineeqr-insta-ext" aria-hidden="true" />
      )}
    </a>
  );
}
