import React from "react";
import { motion } from "framer-motion";
import { Instagram, MessageCircle, MapPin, ArrowUpRight, Star, PhoneCall, Sparkles, UserPlus, Send } from "lucide-react";
import { AURORA_BRAND } from "../../data/auroraData";

export default function AuroraQuickLinks() {
  const links = [
    {
      id: "instagram",
      title: "Follow Us on Instagram",
      subtitle: "Daily fashion drops, festival reels & latest arrivals",
      handle: AURORA_BRAND.instagram.display,
      url: AURORA_BRAND.instagram.url,
      buttonText: "Follow @arora_exclusive",
      buttonSub: "Latest festival & wedding collections",
      badge: "Official Profile",
      icon: Instagram,
      buttonIcon: UserPlus,
      btnClass: "cta-btn-instagram",
      gradient: "linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
      glowColor: "rgba(221, 42, 123, 0.3)"
    },
    {
      id: "whatsapp",
      title: "Chat With Us on WhatsApp",
      subtitle: "Direct personal shopping, size inquiry & outfit booking",
      handle: AURORA_BRAND.whatsapp.display,
      url: `${AURORA_BRAND.whatsapp.url}?text=${encodeURIComponent(AURORA_BRAND.whatsapp.defaultText)}`,
      buttonText: "Message on WhatsApp",
      buttonSub: "+91 7722866553 • Instant reply",
      badge: "Instant Chat",
      icon: MessageCircle,
      buttonIcon: Send,
      btnClass: "cta-btn-whatsapp",
      gradient: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
      glowColor: "rgba(37, 211, 102, 0.3)"
    },
    {
      id: "google",
      title: "Rate & Review on Google",
      subtitle: "Share your shopping experience & get turn-by-turn directions",
      handle: "Google Business Verified",
      url: AURORA_BRAND.googleBusiness.url,
      buttonText: "Give Review on Google",
      buttonSub: "In front of SBI Bank, Ganiyari",
      badge: "Store Reviews",
      icon: MapPin,
      buttonIcon: Star,
      btnClass: "cta-btn-google",
      gradient: "linear-gradient(135deg, #4285F4 0%, #34A853 50%, #FBBC05 100%)",
      glowColor: "rgba(251, 188, 5, 0.3)"
    }
  ];

  return (
    <section id="aurora-quick-links" className="aurora-section aurora-quicklinks-section">
      <div className="aurora-container">
        {/* Section Header */}
        <div className="aurora-section-header">
          <div className="aurora-section-subtitle-wrap">
            <Sparkles size={14} className="text-gold" />
            <span className="aurora-section-subtitle">Official Direct Channels</span>
          </div>
          <h2 className="aurora-section-title">Connect with Arora Exclusive</h2>
          <p className="aurora-section-description">
            Follow our daily drops, send us a WhatsApp message, or leave us a review on Google.
          </p>
        </div>

        {/* Quick Links Cards Grid */}
        <div className="aurora-links-grid">
          {links.map((link, idx) => {
            const Icon = link.icon;
            const BtnIcon = link.buttonIcon;
            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="aurora-link-card"
                style={{ "--glow-color": link.glowColor }}
              >
                {/* Accent Top Line */}
                <div className="aurora-card-accent-line" style={{ background: link.gradient }} />

                <div className="aurora-card-inner">
                  {/* Card Header Row */}
                  <div className="aurora-card-header-row">
                    <div className="aurora-card-icon-wrap" style={{ background: link.gradient }}>
                      <Icon size={24} className="aurora-card-icon" />
                    </div>

                    <div className="aurora-card-title-group">
                      <div className="aurora-card-top-meta">
                        <span className="aurora-card-handle">{link.handle}</span>
                        <span className="aurora-card-badge">{link.badge}</span>
                      </div>
                      <h3 className="aurora-card-title">{link.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="aurora-card-description">{link.subtitle}</p>

                  {/* Direct Action CTA Button */}
                  <div className="aurora-card-cta-box">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`aurora-direct-cta-btn ${link.btnClass}`}
                      aria-label={link.buttonText}
                    >
                      <div className="btn-icon-label-wrap">
                        <BtnIcon size={18} className="cta-action-icon" />
                        <span className="btn-main-label">{link.buttonText}</span>
                      </div>
                      <div className="btn-arrow-wrap">
                        <ArrowUpRight size={17} />
                      </div>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Direct Voice Call Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="aurora-call-banner"
        >
          <div className="aurora-call-info">
            <div className="aurora-call-icon-wrap">
              <PhoneCall size={20} className="text-gold" />
            </div>
            <div>
              <h4 className="aurora-call-title">Prefer a direct voice conversation?</h4>
              <p className="aurora-call-subtitle">Call our store line directly at {AURORA_BRAND.whatsapp.display}</p>
            </div>
          </div>
          <a
            href={`tel:${AURORA_BRAND.whatsapp.number}`}
            className="aurora-call-btn"
            aria-label="Call Arora Exclusive"
          >
            <PhoneCall size={15} />
            <span>Call Now</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
