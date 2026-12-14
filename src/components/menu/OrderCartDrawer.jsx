import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Send, ShoppingBag, Trash2, User } from "lucide-react";

export default function OrderCartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  restaurant
}) {
  const [customerName, setCustomerName] = useState(() => {
    try {
      return localStorage.getItem("dineeqr_customer_name") || "";
    } catch {
      return "";
    }
  });
  const [customerNotes, setCustomerNotes] = useState("");

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSendWhatsApp = () => {
    if (!restaurant.phone) {
      alert("Restaurant contact number is not configured.");
      return;
    }

    let phoneClean = restaurant.phone.replace(/[^0-9]/g, "");
    if (phoneClean.length === 10) {
      phoneClean = `91${phoneClean}`; // Default to India prefix if 10 digits
    }

    const cleanName = customerName.trim().slice(0, 80);
    if (cleanName) {
      try {
        localStorage.setItem("dineeqr_customer_name", cleanName);
      } catch {
        // ignore storage errors
      }
    }

    // Format direct WhatsApp order message
    let message = `🍽️ *Direct Order from DineEQR Menu*\n`;
    message += `*Restaurant:* ${restaurant.name}\n`;
    if (cleanName) {
      message += `*Customer Name:* ${cleanName}\n`;
    }
    message += `----------------------------\n`;

    cartItems.forEach((item, index) => {
      const diet = item.dietary === "veg" ? "🌱" : item.dietary === "non-veg" ? "🍗" : "✨";
      message += `${index + 1}. ${diet} ${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    message += `----------------------------\n`;
    message += `*Total Amount:* ₹${totalAmount}\n`;
    if (customerNotes.trim()) {
      message += `*Special Instructions:* ${customerNotes.trim()}\n`;
    }
    message += `\n_Sent via DineEQR by Black Cardinal_`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${phoneClean}?text=${encoded}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cart-drawer-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="cart-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 42, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <div className="cart-sheet-handle" aria-hidden="true" />
            <div className="cart-drawer-header">
              <div className="cart-header-title">
                <ShoppingBag size={20} />
                <h3>Your Order Tray</h3>
                <motion.span
                  key={totalItemCount}
                  className="cart-count-pill"
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 480, damping: 22 }}
                >
                  {totalItemCount}
                </motion.span>
              </div>
              <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
                <X size={18} />
              </button>
            </div>

            <div className="cart-drawer-body">
              {cartItems.length === 0 ? (
                <div className="cart-empty-view">
                  <ShoppingBag size={48} className="cart-empty-icon" />
                  <h4>Your order tray is empty</h4>
                  <p>Explore the menu and add dishes to review your order before sending.</p>
                </div>
              ) : (
                <>
                  <div className="cart-items-list">
                    <AnimatePresence initial={false}>
                      {cartItems.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 24, height: 0, paddingBottom: 0, marginBottom: 0 }}
                          transition={{ duration: 0.2 }}
                          className="cart-item-row"
                        >
                          <div className="cart-item-info">
                            <div className="cart-item-title-row">
                              <span className={`diet-dot ${item.dietary || "veg"}`} />
                              <strong>{item.name}</strong>
                            </div>
                            <span className="cart-item-unit-price">₹{item.price} each</span>
                          </div>

                          <div className="cart-qty-controls">
                            <button
                              className="qty-btn"
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <motion.span
                              key={item.quantity}
                              className="qty-number"
                              initial={{ scale: 1.35 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 500, damping: 22 }}
                            >
                              {item.quantity}
                            </motion.span>
                            <button
                              className="qty-btn"
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <strong className="cart-item-total">₹{item.price * item.quantity}</strong>

                          <button
                            className="cart-remove-btn"
                            onClick={() => onRemoveItem(item.id)}
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Customer Name & Optional Cooking Notes */}
                  <div className="cart-order-inputs">
                    <label className="cart-input-label">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                        <User size={13} aria-hidden="true" /> Your Name (Optional)
                      </span>
                      <input
                        type="text"
                        placeholder="Enter your name (e.g. Rahul)"
                        maxLength={80}
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                      />
                    </label>

                    <label className="cart-input-label">
                      <span>Order / Cooking Notes (Optional)</span>
                      <input
                        type="text"
                        placeholder="e.g. Less spicy, extra cheese, pack order"
                        maxLength={200}
                        value={customerNotes}
                        onChange={(e) => setCustomerNotes(e.target.value)}
                      />
                    </label>
                  </div>
                </>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-subtotal-row">
                  <span>Estimated Total:</span>
                  <motion.strong
                    key={totalAmount}
                    className="cart-subtotal-price"
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 450, damping: 24 }}
                  >
                    ₹{totalAmount}
                  </motion.strong>
                </div>

                <button
                  className="btn btn-primary btn-block btn-lg whatsapp-order-btn"
                  onClick={handleSendWhatsApp}
                >
                  <Send size={16} /> Direct Order on WhatsApp
                </button>

                <button className="cart-clear-btn" onClick={onClearCart}>
                  Clear Tray
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
