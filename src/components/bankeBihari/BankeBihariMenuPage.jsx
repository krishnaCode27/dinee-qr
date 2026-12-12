import React, { useState, useMemo, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import {
  BANKE_BIHARI_BRAND,
  BANKE_BIHARI_CATEGORIES,
  BANKE_BIHARI_MENU_ITEMS
} from "../../data/bankeBihariData";
import BankeBihariHeroSection from "./BankeBihariHeroSection";
import BankeBihariCategoryTabs from "./BankeBihariCategoryTabs";
import BankeBihariMenuCard from "./BankeBihariMenuCard";
import OrderCartDrawer from "../menu/OrderCartDrawer";
import { sanitizeInstagramUrl } from "../../utils/security";
import "./banke-bihari-styles.css";
import { Utensils, ShoppingBag, ChevronRight, MessageCircle, Phone, Instagram, ExternalLink } from "lucide-react";

export default function BankeBihariMenuPage() {
  const { restaurants } = useApp();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menuSectionRef = useRef(null);

  const bankeRecord = restaurants.find((r) => r.slug === "banke-bihari-fast-food");
  const activeTemplateId = searchParams.get("template") || bankeRecord?.templateId || "poster";
  const themeClass =
    activeTemplateId && activeTemplateId !== "poster"
      ? `bb-theme-${activeTemplateId}`
      : "";

  useEffect(() => {
    document.title = "Banke Bihari Fast Food — Tasty Food... Happy Mood...";
    window.scrollTo(0, 0);
    return () => {
      document.title = "DineEQR | Digital QR Menu Platform by Black Cardinal";
    };
  }, []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { All: BANKE_BIHARI_MENU_ITEMS.length };
    BANKE_BIHARI_CATEGORIES.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = BANKE_BIHARI_MENU_ITEMS.filter((item) => item.category === cat).length;
      }
    });
    return counts;
  }, []);

  // Filtered Items
  const filteredItems = useMemo(() => {
    return BANKE_BIHARI_MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesQuick =
        quickFilter === "all" ||
        (quickFilter === "featured" && item.featured) ||
        (quickFilter === "mini-pizza" && item.subGroup === "Mini Pizza") ||
        (quickFilter === "big-pizza" && item.subGroup === "Big Pizza");

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subGroup && item.subGroup.toLowerCase().includes(q));

      return matchesCategory && matchesQuick && matchesSearch;
    });
  }, [activeCategory, quickFilter, searchQuery]);

  // Group items by category when viewing All
  const groupedSections = useMemo(() => {
    if (activeCategory !== "All" || searchQuery.trim() || quickFilter !== "all") {
      return [
        {
          category:
            quickFilter === "mini-pizza"
              ? "Mini Pizza"
              : quickFilter === "big-pizza"
              ? "Big Pizza"
              : activeCategory === "All"
              ? "Menu Results"
              : activeCategory,
          items: filteredItems
        }
      ];
    }

    const sections = [];
    const categoryOrder = BANKE_BIHARI_CATEGORIES.filter((c) => c !== "All");

    categoryOrder.forEach((cat) => {
      const catItems = filteredItems.filter((i) => i.category === cat);
      if (catItems.length > 0) {
        sections.push({ category: cat, items: catItems });
      }
    });

    return sections;
  }, [activeCategory, searchQuery, quickFilter, filteredItems]);

  const categoryEmojiMap = {
    Pizza: "🍕",
    "Mini Pizza": "🍕",
    "Big Pizza": "🍕",
    Patties: "🥟",
    Burger: "🍔",
    Sandwich: "🥪",
    Chawmin: "🍜",
    Maggi: "🍲",
    "Kulhad Special": "☕",
    Shake: "🥤",
    "Coffee Cold": "🧋",
    "Wrap Rolls": "🌯"
  };

  // Cart Handlers
  const handleAddToCart = (cartProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === cartProduct.id);
      if (existing) {
        return prev.map((i) =>
          i.id === cartProduct.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...cartProduct, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
      );
    }
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const waDirectUrl = `https://wa.me/${BANKE_BIHARI_BRAND.whatsapp}?text=${encodeURIComponent(
    "Hello Banke Bihari Fast Food! I am checking your digital menu and would like to place an order."
  )}`;
  const safeInstaUrl = sanitizeInstagramUrl(
    bankeRecord?.instagramUrl || BANKE_BIHARI_BRAND.instagramUrl
  );

  return (
    <div className={`bb-menu-shell ${themeClass}`}>
      {/* Top Bar */}
      <header className="bb-top-nav">
        <div className="bb-container bb-top-nav-inner">
          <Link
            to="/banke-bihari-fast-food"
            className="bb-nav-brand"
            title="Banke Bihari Fast Food Digital Menu"
          >
            <div className="bb-nav-brand-logo">{BANKE_BIHARI_BRAND.logoEmoji}</div>
            <div className="bb-nav-brand-text">
              <span className="bb-nav-title">Banke Bihari Fast Food</span>
              <span className="bb-nav-tagline">{BANKE_BIHARI_BRAND.tagline}</span>
            </div>
          </Link>

          <div className="bb-nav-actions">
            {safeInstaUrl && (
              <motion.a
                href={safeInstaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-nav-insta-btn"
                title="Follow Banke Bihari Fast Food on Instagram"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram size={14} />
                <span className="bb-hide-xs">Follow</span>
              </motion.a>
            )}
            <motion.a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bb-nav-wa-btn"
              title="Order on WhatsApp"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={14} />
              <span>Order</span>
            </motion.a>
          </div>
        </div>
      </header>

      {/* Clean Brand Header */}
      <BankeBihariHeroSection brand={BANKE_BIHARI_BRAND} customInstagramUrl={safeInstaUrl} />

      {/* Sticky Category Tabs & Search */}
      <div ref={menuSectionRef} id="banke-bihari-menu-section">
        <BankeBihariCategoryTabs
          categories={BANKE_BIHARI_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setSearchQuery("");
            setQuickFilter("all");
          }}
          categoryCounts={categoryCounts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          quickFilter={quickFilter}
          onQuickFilterChange={(filterId) => {
            setQuickFilter(filterId);
            if (filterId === "mini-pizza" || filterId === "big-pizza") {
              setActiveCategory("Pizza");
            }
          }}
        />
      </div>

      {/* Menu Section */}
      <main className="bb-menu-list-section">
        <div className="bb-container">
          {filteredItems.length === 0 ? (
            <div className="bb-empty-products">
              <Utensils size={36} style={{ color: "#FACC15", marginBottom: "10px" }} />
              <h3>No dishes match your filter</h3>
              <p>Try clearing search keywords or switching category filters.</p>
              <button
                type="button"
                className="bb-reset-btn"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                  setQuickFilter("all");
                }}
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="bb-sections-list">
              {groupedSections.map((sec) => (
                <motion.section
                  key={sec.category}
                  className="bb-category-block"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="bb-category-strip-header">
                    <div className="bb-strip-title-row">
                      <span className="bb-strip-icon">
                        {categoryEmojiMap[sec.category] || "🍴"}
                      </span>
                      <h2 className="bb-strip-title">{sec.category}</h2>
                    </div>
                    <span className="bb-strip-count">
                      {sec.items.length} {sec.items.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="bb-category-items-rows">
                    <AnimatePresence mode="popLayout">
                      {sec.items.map((item, idx) => (
                        <BankeBihariMenuCard
                          key={item.id}
                          item={item}
                          index={idx}
                          cartItems={cart}
                          onAddToCart={handleAddToCart}
                          onUpdateQty={handleUpdateQty}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.section>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Floating WhatsApp Order Tray Bar */}
      <AnimatePresence>
        {totalCartCount > 0 && (
          <motion.div
            className="bb-floating-tray-bar"
            onClick={() => setIsCartOpen(true)}
            role="button"
            tabIndex={0}
            initial={{ opacity: 0, y: 40, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 40, x: "-50%" }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setIsCartOpen(true);
            }}
          >
            <div className="bb-tray-left">
              <span className="bb-tray-count-badge">
                <ShoppingBag size={12} style={{ marginRight: "4px", verticalAlign: "-1px" }} />
                {totalCartCount} {totalCartCount === 1 ? "item" : "items"}
              </span>
              <div className="bb-tray-total">
                <strong>₹{totalCartAmount}</strong>
                <small>Send Order on WhatsApp</small>
              </div>
            </div>

            <div className="bb-tray-right">
              <span>Order on WhatsApp</span>
              <ChevronRight size={15} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Public Footer */}
      <footer className="bb-public-footer">
        <div className="bb-container bb-footer-inner">
          <div className="bb-footer-brand-title">
            Banke Bihari <span>Fast Food</span>
          </div>
          <p className="bb-footer-sub">
            {BANKE_BIHARI_BRAND.tagline} • Owner: {BANKE_BIHARI_BRAND.owner} ({BANKE_BIHARI_BRAND.experience} Experience)
          </p>

          <div className="bb-footer-meta">
            <span>
              📍 {BANKE_BIHARI_BRAND.location}, {BANKE_BIHARI_BRAND.city}
            </span>
            {BANKE_BIHARI_BRAND.openingHours && (
              <span>🕒 {BANKE_BIHARI_BRAND.openingHours}</span>
            )}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "4px" }}>
            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bb-footer-wa-cta"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Order: {BANKE_BIHARI_BRAND.phoneDisplay}</span>
            </a>

            {safeInstaUrl && (
              <a
                href={safeInstaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-footer-insta-cta"
              >
                <Instagram size={16} />
                <span>Follow Us on Instagram</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>

          <div className="bb-footer-powered">
            <span>
              Powered by <strong>DineEQR</strong> • <strong>Black Cardinal</strong>
            </span>
            <span>•</span>
            <Link to="/">Create a Digital QR Menu for Your Restaurant</Link>
          </div>
        </div>
      </footer>

      {/* WhatsApp Order Tray Drawer */}
      <OrderCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        restaurant={BANKE_BIHARI_BRAND}
      />
    </div>
  );
}
