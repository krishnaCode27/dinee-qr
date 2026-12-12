import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Leaf } from "lucide-react";
import InstagramFollowButton from "../common/InstagramFollowButton";
import { sanitizeImageUrl, sanitizePhone } from "../../utils/security";

export default function BankeBihariHeroSection({ brand, customInstagramUrl }) {
  const cleanPhone = sanitizePhone(brand.whatsapp || brand.phone);
  const waDigits = cleanPhone ? cleanPhone.replace(/\+/g, "") : "";
  const waUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hello ${brand.name}! I am checking your digital menu and would like to place an order.`
      )}`
    : "";
  const safeCover = sanitizeImageUrl(brand.coverImage);

  return (
    <section
      className={`bb-compact-brand-header ${safeCover ? "has-cover" : ""}`}
    >
      <div className="bb-container">
        <motion.div
          className="bb-brand-header-content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Compact Top Badges */}
          {(brand.blessing || brand.badge) && (
            <div className="bb-hero-top-pills">
              {brand.blessing && <span className="bb-blessing-pill">{brand.blessing}</span>}
              {brand.badge && (
                <span className="bb-veg-kitchen-pill">
                  <Leaf size={12} aria-hidden="true" />
                  <span>{brand.badge}</span>
                </span>
              )}
            </div>
          )}

          {/* Brand Title */}
          <h1 className="bb-brand-title">
            {brand.name === "Banke Bihari Fast Food" ? (
              <>
                <span className="bb-title-amber">Banke Bihari</span>{" "}
                <span className="bb-title-ivory">Fast Food</span>
              </>
            ) : (
              <span className="bb-title-ivory">{brand.name}</span>
            )}
          </h1>

          {/* Subtitle / Owner line */}
          {(brand.tagline || brand.owner) && (
            <p className="bb-brand-tagline">
              {brand.tagline && <span>{brand.tagline}</span>}
              {brand.tagline && brand.owner && <span className="bb-inline-sep">•</span>}
              {brand.owner && (
                <span>
                  Owner: <strong>{brand.owner}</strong>
                  {brand.experience ? ` (${brand.experience} Exp.)` : ""}
                </span>
              )}
            </p>
          )}

          {/* Compact Location & Real Opening Hours Bar */}
          {(brand.location || brand.city || brand.openingHours) && (
            <div className="bb-info-glass-bar">
              {(brand.location || brand.city) && (
                <div className="bb-info-line">
                  <MapPin size={13} className="bb-meta-ico" aria-hidden="true" />
                  <span>
                    {[brand.location, brand.city].filter(Boolean).join(", ")}
                  </span>
                </div>
              )}
              {(brand.location || brand.city) && brand.openingHours && (
                <div className="bb-info-divider" />
              )}
              {brand.openingHours && (
                <div className="bb-info-line">
                  <Clock size={13} className="bb-meta-ico" aria-hidden="true" />
                  <span>{brand.openingHours}</span>
                </div>
              )}
            </div>
          )}

          {/* Compact Mobile-First Action Row */}
          <div className="bb-phone-pill-row">
            <InstagramFollowButton
              url={customInstagramUrl}
              restaurantName={brand.name}
              variant="pill"
              label="Follow us on Instagram"
            />

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-whatsapp-hero-pill"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            )}

            {cleanPhone && (
              <a
                href={`tel:${cleanPhone}`}
                className="bb-phone-highlight-pill"
              >
                <Phone size={14} aria-hidden="true" />
                <span>Call {brand.phoneDisplay || brand.phone}</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
