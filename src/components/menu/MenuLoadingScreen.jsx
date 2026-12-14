import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircularBrandLogo } from "../common/BrandLogo";
import { sanitizeImageUrl } from "../../utils/security";

export default function MenuLoadingScreen({
  isLoading,
  restaurantName = "Digital Menu",
  tagline = "Preparing fresh menu for you...",
  logoImage = "",
  variant = "light"
}) {
  const safeLogo = sanitizeImageUrl(logoImage);
  const [logoError, setLogoError] = useState(false);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={`menu-loader-overlay ${variant === "bb" ? "is-bb" : ""}`}
          role="status"
          aria-live="polite"
          aria-label={`Loading ${restaurantName} menu`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: "easeOut" } }}
        >
          {/* Branded Spinner & Restaurant Title */}
          <motion.div
            className="menu-loader-hero"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="menu-loader-orbit-wrap">
              <span className="menu-loader-ring" aria-hidden="true" />
              <span className="menu-loader-ring-glow" aria-hidden="true" />
              {safeLogo && !logoError ? (
                <img
                  src={safeLogo}
                  alt={restaurantName}
                  className="menu-loader-custom-logo"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <CircularBrandLogo size={64} />
              )}
            </div>

            <h2 className="menu-loader-title">{restaurantName}</h2>
            <p className="menu-loader-subtitle">
              <span>{tagline}</span>
              <span className="menu-loader-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </p>

            <div className="menu-loader-progress-track" aria-hidden="true">
              <div className="menu-loader-progress-bar" />
            </div>
          </motion.div>

          {/* Shimmer Skeleton Preview */}
          <div className="menu-loader-skeleton-wrap" aria-hidden="true">
            <div className="menu-skel-pills">
              <span className="menu-skel-pill is-wide" />
              <span className="menu-skel-pill" />
              <span className="menu-skel-pill" />
              <span className="menu-skel-pill is-short" />
            </div>

            <div className="menu-skel-cards">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="menu-skel-card">
                  <div className="menu-skel-lines">
                    <span className="menu-skel-line is-badge" />
                    <span className="menu-skel-line is-title" />
                    <span className="menu-skel-line is-desc" />
                    <span className="menu-skel-line is-price" />
                  </div>
                  <div className="menu-skel-thumb" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
