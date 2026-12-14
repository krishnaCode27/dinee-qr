import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Clock, Plus, Minus, ShoppingBag, Check } from "lucide-react";
import DishImage from "../common/DishImage";

export default function ComboDetailsModal({
  combo,
  onClose,
  cartItems = [],
  onAddToCart,
  onUpdateQty
}) {
  useEffect(() => {
    if (!combo) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [combo, onClose]);

  const comboItems = Array.isArray(combo?.comboItems) ? combo.comboItems : [];
  const computedTotal = comboItems.reduce((sum, ci) => sum + (Number(ci.price) || 0), 0);
  const regularTotal = combo?.originalPrice || computedTotal;
  const savings = regularTotal > (combo?.price || 0) ? regularTotal - combo.price : 0;
  const inCartItem = combo ? cartItems.find((i) => i.id === combo.id) : null;
  const isAvailable = combo ? combo.available !== false : false;

  return (
    <AnimatePresence>
      {combo && (
        <motion.div
          className="combo-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="combo-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="combo-modal-title"
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="combo-modal-handle" aria-hidden="true" />
            {/* Gradient Hero Header */}
            <div className="combo-modal-hero">
              <button
                type="button"
                className="combo-modal-close"
                onClick={onClose}
                aria-label="Close combo details"
              >
                <X size={18} />
              </button>

              <div className="combo-modal-pills">
                <span className="combo-hero-tag">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>SPECIAL COMBO OFFER</span>
                </span>
                {combo.offerLabel && (
                  <span className="combo-hero-expiry">
                    <Clock size={12} aria-hidden="true" />
                    <span>{combo.offerLabel}</span>
                  </span>
                )}
              </div>

              <h3 id="combo-modal-title" className="combo-modal-title">
                {combo.name}
              </h3>
              <p className="combo-modal-subtitle">
                {comboItems.length} freshly prepared pure veg items included in this value combo
              </p>
            </div>

            {/* Included Items Breakdown */}
            <div className="combo-modal-body">
              <div className="combo-items-header">
                <span>INCLUDED ITEMS</span>
                <span>REGULAR PRICE</span>
              </div>

              <div className="combo-items-list">
                {comboItems.map((ci, idx) => (
                  <motion.div
                    key={`${combo.id}-item-${idx}`}
                    className="combo-item-row"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                  >
                    <div className="combo-item-left">
                      <div className="combo-item-thumb">
                        <DishImage
                          src={ci.image || combo.image}
                          alt={ci.name}
                          category={combo.category}
                          className="combo-item-thumb-img"
                        />
                      </div>
                      <div className="combo-item-meta">
                        <div className="combo-item-top-meta">
                          <span className="diet-dot veg" aria-hidden="true" />
                          <span className="combo-item-step">Item {idx + 1}</span>
                        </div>
                        <strong className="combo-item-name">{ci.name}</strong>
                      </div>
                    </div>

                    <div className="combo-item-price-pill">₹{ci.price}</div>
                  </motion.div>
                ))}
              </div>

              {/* Savings Summary Card */}
              <div className="combo-summary-box">
                <div className="combo-summary-row">
                  <span>Individual Items Total ({comboItems.length} items)</span>
                  <span className="combo-summary-strike">₹{regularTotal}</span>
                </div>
                <div className="combo-summary-divider" />
                <div className="combo-summary-final">
                  <div>
                    <span className="combo-final-label">Special Combo Price</span>
                    {savings > 0 && (
                      <span className="combo-savings-badge">You Save ₹{savings}!</span>
                    )}
                  </div>
                  <strong className="combo-final-price">₹{combo.price}</strong>
                </div>
              </div>
            </div>

            {/* Bottom CTA Footer */}
            <div className="combo-modal-footer">
              {isAvailable ? (
                inCartItem ? (
                  <div className="combo-footer-cart-row">
                    <div className="combo-footer-qty">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(combo.id, inCartItem.quantity - 1)}
                        aria-label={`Decrease ${combo.name} quantity`}
                      >
                        <Minus size={15} />
                      </button>
                      <span>{inCartItem.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(combo.id, inCartItem.quantity + 1)}
                        aria-label={`Increase ${combo.name} quantity`}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="combo-footer-done-btn"
                      onClick={onClose}
                    >
                      <Check size={16} aria-hidden="true" />
                      <span>Added (₹{combo.price * inCartItem.quantity}) • Done</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="combo-footer-add-btn"
                    onClick={() =>
                      onAddToCart({
                        ...combo,
                        dietary: combo.dietary || "veg"
                      })
                    }
                  >
                    <ShoppingBag size={17} aria-hidden="true" />
                    <span>Add Combo to Order Tray • ₹{combo.price}</span>
                  </button>
                )
              ) : (
                <div className="combo-footer-soldout">Currently Unavailable</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
