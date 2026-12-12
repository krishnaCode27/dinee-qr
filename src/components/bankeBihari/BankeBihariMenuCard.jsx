import React, { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Minus } from "lucide-react";
import DishImage from "../common/DishImage";

export default function BankeBihariMenuCard({
  item,
  index = 0,
  cartItems = [],
  onAddToCart,
  onUpdateQty
}) {
  const [selectedPortion, setSelectedPortion] = useState("half");
  const hasSizes = Boolean(item.hasSizes && item.sizes?.half && item.sizes?.full);
  const isAvailable = item.available !== false;

  const activePortionObj = hasSizes ? item.sizes[selectedPortion] : null;
  const activePrice = hasSizes ? activePortionObj.price : item.price;
  const cartItemId = hasSizes ? `${item.id}-${selectedPortion}` : item.id;
  const cartItemName = hasSizes ? `${item.name} (${activePortionObj.label})` : item.name;
  const inCart = cartItems.find((i) => i.id === cartItemId);

  const dietary = item.dietary;

  return (
    <motion.article
      className={`bb-menu-list-row ${!isAvailable ? "is-sold-out" : ""}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: Math.min(index * 0.015, 0.16),
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      {/* Left Info Column */}
      <div className="bb-list-main-info">
        <div>
          {(dietary || item.featured || item.badge || item.spiceLevel > 1 || !isAvailable) && (
            <div className="bb-list-badges-line">
              {dietary && (
                <span
                  className={`bb-veg-box is-${dietary}`}
                  title={
                    dietary === "non-veg"
                      ? "Non-Vegetarian"
                      : dietary === "egg"
                      ? "Contains Egg"
                      : "Pure Vegetarian"
                  }
                >
                  <span className="bb-veg-dot" />
                </span>
              )}

              {item.featured && (
                <span className="bb-list-item-badge is-bestseller">Bestseller</span>
              )}

              {!item.featured && item.badge && (
                <span className="bb-list-item-badge">{item.badge}</span>
              )}

              {!isAvailable && (
                <span className="bb-list-soldout-badge">Sold Out</span>
              )}

              {item.spiceLevel > 1 && (
                <span className="bb-list-spice-level" title={`Spice Level: ${item.spiceLevel}/3`}>
                  {[...Array(item.spiceLevel)].map((_, i) => (
                    <Flame key={i} size={11} className="bb-chili-icon" aria-hidden="true" />
                  ))}
                </span>
              )}
            </div>
          )}

          <h3 className="bb-list-item-name">{item.name}</h3>
          {item.description && <p className="bb-list-item-desc">{item.description}</p>}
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

          {isAvailable && (
            inCart ? (
              <div className="bb-qty-control">
                <button
                  type="button"
                  onClick={() => onUpdateQty(cartItemId, inCart.quantity - 1)}
                  aria-label={`Decrease ${cartItemName} quantity`}
                >
                  <Minus size={12} />
                </button>
                <span>{inCart.quantity}</span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(cartItemId, inCart.quantity + 1)}
                  aria-label={`Increase ${cartItemName} quantity`}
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
                    dietary: dietary || "veg"
                  })
                }
                aria-label={`Add ${cartItemName} to order tray`}
              >
                <Plus size={13} aria-hidden="true" /> Add
              </button>
            )
          )}
        </div>
      </div>

      {/* Right Thumbnail Column (Layout-shift safe + Neutral Placeholder on missing/error) */}
      <div className="bb-list-media-wrap">
        <DishImage
          src={item.image}
          alt={item.name}
          category={item.category}
          className="bb-list-photo"
          priority={index < 4}
        />
      </div>
    </motion.article>
  );
}
