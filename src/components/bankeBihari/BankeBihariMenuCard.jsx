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
  const [imageLoaded, setImageLoaded] = useState(false);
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
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -2 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.025, 0.25),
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
              <motion.button
                type="button"
                className={`bb-size-price-tag ${selectedPortion === "half" ? "is-active" : ""}`}
                onClick={() => setSelectedPortion("half")}
                whileTap={{ scale: 0.94 }}
              >
                <span className="bb-size-title">{item.sizes.half.label}</span>
                <strong className="bb-size-amount">₹{item.sizes.half.price}</strong>
              </motion.button>

              <motion.button
                type="button"
                className={`bb-size-price-tag ${selectedPortion === "full" ? "is-active" : ""}`}
                onClick={() => setSelectedPortion("full")}
                whileTap={{ scale: 0.94 }}
              >
                <span className="bb-size-title">{item.sizes.full.label}</span>
                <strong className="bb-size-amount">₹{item.sizes.full.price}</strong>
              </motion.button>
            </div>
          ) : (
            <div className="bb-list-single-price">
              <span className="bb-price-symbol">₹</span>
              <strong className="bb-price-num">{item.price}</strong>
            </div>
          )}

          {inCart ? (
            <motion.div
              className="bb-qty-control"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.16 }}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => onUpdateQty(cartItemId, inCart.quantity - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={12} />
              </motion.button>
              <span>{inCart.quantity}</span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => onUpdateQty(cartItemId, inCart.quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={12} />
              </motion.button>
            </motion.div>
          ) : (
            <motion.button
              type="button"
              className="bb-add-tray-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.92 }}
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
            </motion.button>
          )}
        </div>
      </div>

      {/* Right Thumbnail Column */}
      <div className="bb-list-media-wrap">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`bb-list-photo ${imageLoaded ? "is-loaded" : "is-loading"}`}
        />
        <div className="bb-list-photo-overlay" />
      </div>
    </motion.article>
  );
}
