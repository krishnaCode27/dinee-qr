import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Leaf, Instagram, ExternalLink } from "lucide-react";
import { sanitizeInstagramUrl } from "../../utils/security";

export default function BankeBihariHeroSection({ brand, customInstagramUrl }) {
  const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    "Hello Banke Bihari Fast Food! I want to place an order from your digital menu."
  )}`;
  const safeInstaUrl = sanitizeInstagramUrl(customInstagramUrl || brand.instagramUrl);

  return (
    <section className="bb-compact-brand-header">
      <div className="bb-container">
        <motion.div
          className="bb-brand-header-content"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Compact Top Status Badges */}
          <motion.div
            className="bb-hero-top-pills"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <span className="bb-blessing-pill">{brand.blessing}</span>
            <span className="bb-veg-kitchen-pill">
              <Leaf size={12} />
              <span>{brand.badge}</span>
            </span>
          </motion.div>

          {/* Clean Brand Title */}
          <h1 className="bb-brand-title">
            <span className="bb-title-amber">Banke Bihari</span>{" "}
            <span className="bb-title-ivory">Fast Food</span>
          </h1>

          {/* Clean Subtitle Line */}
          <p className="bb-brand-tagline">
            {brand.tagline}
            <span className="bb-inline-sep">•</span>
            <span>
              Owner: <strong>{brand.owner}</strong> ({brand.experience} Exp.)
            </span>
          </p>

          {/* Compact Location & Timing Strip */}
          <motion.div
            className="bb-info-glass-bar"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.12 }}
          >
            <div className="bb-info-line">
              <MapPin size={13} className="bb-meta-ico" />
              <span>
                {brand.location}, {brand.city}
              </span>
            </div>
            {brand.openingHours && (
              <>
                <div className="bb-info-divider" />
                <div className="bb-info-line">
                  <Clock size={13} className="bb-meta-ico" />
                  <span>{brand.openingHours}</span>
                </div>
              </>
            )}
          </motion.div>

          {/* Animated Action Row: Instagram Follow + WhatsApp Order + Call */}
          <motion.div
            className="bb-phone-pill-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            {safeInstaUrl && (
              <motion.a
                href={safeInstaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-instagram-hero-pill"
                title={`Follow ${brand.name} on Instagram`}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Instagram size={16} />
                <span>Follow on Instagram</span>
                <ExternalLink size={12} />
              </motion.a>
            )}

            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bb-whatsapp-hero-pill"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={15} />
              <span>WhatsApp Order</span>
            </motion.a>

            <motion.a
              href={`tel:+91${brand.phoneDisplay}`}
              className="bb-phone-highlight-pill"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Phone size={14} />
              <span>{brand.phoneDisplay}</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
