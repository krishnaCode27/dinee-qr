import React from "react";
import { Phone, MessageCircle, MapPin, Bike, Leaf, UserCheck, Instagram, ExternalLink } from "lucide-react";
import { sanitizeInstagramUrl } from "../../utils/security";

export default function BankeBihariHeroSection({ brand }) {
  const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    "Hello Banke Bihari Fast Food! I want to place an order from your digital menu."
  )}`;
  const safeInstaUrl = sanitizeInstagramUrl(brand.instagramUrl);

  return (
    <section className="bb-compact-brand-header">
      <div className="bb-container">
        <div className="bb-brand-header-content">
          {/* Sacred Header */}
          <div className="bb-blessing-text">{brand.blessing}</div>

          {/* Brand Heading */}
          <h1 className="bb-brand-title">
            <span className="bb-title-amber">Banke Bihari</span>{" "}
            <span className="bb-title-ivory">Fast Food</span>
          </h1>

          <p className="bb-brand-tagline">{brand.tagline}</p>

          {/* Owner & Experience Badge */}
          <div className="bb-owner-strip">
            <UserCheck size={14} />
            <span>Owner: {brand.owner}</span>
            <span>|</span>
            <span>Experience: {brand.experience}</span>
          </div>

          {/* Highlighted Phone, WhatsApp & Instagram Pills */}
          <div className="bb-phone-pill-row">
            <a href={`tel:+91${brand.phoneDisplay}`} className="bb-phone-highlight-pill">
              <Phone size={15} />
              <span>{brand.phoneDisplay}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bb-whatsapp-hero-pill"
            >
              <MessageCircle size={15} />
              <span>WhatsApp Order: {brand.phoneDisplay}</span>
            </a>
            {safeInstaUrl && (
              <a
                href={safeInstaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-instagram-hero-pill"
                title={`Follow ${brand.name} on Instagram`}
              >
                <Instagram size={15} />
                <span>Follow on Instagram</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          {/* Online Delivery Offer Banner */}
          <div className="bb-delivery-banner">
            <div className="bb-delivery-title">
              <Bike size={16} />
              <span>{brand.deliveryHeadline}</span>
            </div>
            <div className="bb-delivery-sub">{brand.deliveryOffer}</div>
          </div>

          {/* Address & Pure Veg Meta Pills */}
          <div className="bb-brand-meta-pills">
            <div className="bb-meta-pill">
              <MapPin size={12} className="bb-meta-ico" />
              <span>
                {brand.location}, {brand.city}
              </span>
            </div>
            <div className="bb-meta-pill is-veg-pill">
              <Leaf size={12} />
              <span>{brand.badge}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
