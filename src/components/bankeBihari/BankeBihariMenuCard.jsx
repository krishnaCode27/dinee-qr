import React, { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Minus } from "lucide-react";

export default function BankeBihariMenuCard({
  item,
  index = 0,
  cartItems = [],
  onAddToCart,
  onUpdateQty
}) {
  const [selectedPortion, setSelectedPortion] = useState("half");
  const hasSizes = Boolean(item.hasSizes && item.sizes);

  const activePortionObj = hasSizes ? item.sizes[selectedPortion] : null;
  const activePrice = hasSizes ? activePortionObj.price : item.price;
  const cartItemId = hasSizes ? `${item.id}-${selectedPortion}` : item.id;
  const cartItemName = hasSizes ? `${item.name} (${activePortionObj.label})` : item.name;
  const inCart = cartItems.find((i) => i.id === cartItemId);

  return (
    <motion.article
      className="bb-menu-list-row"
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.025, 0.3),
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      {/* Left Info Column */}
      <div className="bb-list-main-info">
        <div>
          <div className="bb-list-badges-line">
            {/* Pure Vegetarian Indicator */}
            <span className="bb-veg-box" title="100% Pure Vegetarian">
              <span className="bb-veg-dot" />
            </span>

            {item.badge && <span className="bb-list-item-badge">{item.badge}</span>}

            {item.spiceLevel > 1 && (
              <span className="bb-list-spice-level" title={`Spice Level: ${item.spiceLevel}/3`}>
                {[...Array(item.spiceLevel)].map((_, i) => (
                  <Flame key={i} size={11} className="bb-chili-icon" />
                ))}
              </span>
            )}
          </div>

          <h3 className="bb-list-item-name">{item.name}</h3>
          <p className="bb-list-item-desc">{item.description}</p>
        </div>

        {/* Portion Prices & Add to Tray Controls */}
        <div className="bb-price-action-bar">
          {hasSizes ? (
            <div className="bb-list-sizes-price">
              <button
                type="button"
                className={`bb-size-price-tag ${selectedPortion === "half" ? "is-active" : ""}`}
                onClick={() => setSelectedPortion("half")}
              >
                <span className="bb-size-title">{item.sizes.half.label}</span>
                <strong className="bb-size-amount">₹{item.sizes.half.price}</strong>
              </button>

              <button
                type="button"
                className={`bb-size-price-tag ${selectedPortion === "full" ? "is-active" : ""}`}
                onClick={() => setSelectedPortion("full")}
              >
                <span className="bb-size-title">{item.sizes.full.label}</span>
                <strong className="bb-size-amount">₹{item.sizes.full.price}</strong>
              </button>
            </div>
          ) : (
            <div className="bb-list-single-price">
              <span className="bb-price-symbol">₹</span>
              <strong className="bb-price-num">{item.price}</strong>
            </div>
          )}

          {inCart ? (
            <div className="bb-qty-control">
              <button
                type="button"
                onClick={() => onUpdateQty(cartItemId, inCart.quantity - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={12} />
              </button>
              <span>{inCart.quantity}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(cartItemId, inCart.quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={12} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="bb-add-tray-btn"
              onClick={() =>
                onAddToCart({
                  id: cartItemId,
                  name: cartItemName,
                  price: activePrice,
                  dietary: "veg"
                })
              }
            >
              <Plus size={13} /> Add
            </button>
          )}
        </div>
      </div>

      {/* Right Thumbnail Column */}
      <div className="bb-list-media-wrap">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="bb-list-photo"
        />
        <div className="bb-list-photo-overlay" />
      </div>
    </motion.article>
  );
}
