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
import BrandLogo from "../common/BrandLogo";
import InstagramFollowButton from "../common/InstagramFollowButton";
import { sanitizeInstagramUrl, sanitizeGoogleReviewUrl, sanitizePhone } from "../../utils/security";
import "./banke-bihari-styles.css";
import { Utensils, ShoppingBag, ChevronRight, MessageCircle, Star, ExternalLink } from "lucide-react";

export default function BankeBihariMenuPage() {
  const { restaurants, incrementViews } = useApp();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menuSectionRef = useRef(null);
  const trackedSlugRef = useRef(null);

  const bankeRecord = useMemo(
    () => restaurants.find((r) => r.slug === "banke-bihari-fast-food"),
    [restaurants]
  );

  // Merge live admin-edited restaurant record with brand defaults
  const liveBrand = useMemo(() => {
    const rawPhone = bankeRecord?.phone || BANKE_BIHARI_BRAND.phone;
    const cleanWaDigits = (sanitizePhone(rawPhone) || BANKE_BIHARI_BRAND.whatsapp).replace(/\+/g, "");
    const normalizedWa = cleanWaDigits.length === 10 ? `91${cleanWaDigits}` : cleanWaDigits;

    return {
      ...BANKE_BIHARI_BRAND,
      name: bankeRecord?.name || BANKE_BIHARI_BRAND.name,
      slug: bankeRecord?.slug || BANKE_BIHARI_BRAND.slug,
      owner: bankeRecord?.ownerName ?? BANKE_BIHARI_BRAND.owner,
      tagline: bankeRecord?.tagline ?? BANKE_BIHARI_BRAND.tagline,
      description: bankeRecord?.description ?? BANKE_BIHARI_BRAND.description,
      location: bankeRecord?.address ?? BANKE_BIHARI_BRAND.location,
      city: bankeRecord?.city ?? BANKE_BIHARI_BRAND.city,
      openingHours: bankeRecord ? bankeRecord.openingHours : BANKE_BIHARI_BRAND.openingHours,
      phone: rawPhone,
      phoneDisplay: rawPhone.replace(/^\+91\s*/, ""),
      whatsapp: normalizedWa,
      logoEmoji: bankeRecord?.logo || BANKE_BIHARI_BRAND.logoEmoji,
      coverImage: bankeRecord?.coverImage || "",
      googleReviewEnabled: Boolean(bankeRecord?.googleReviewEnabled),
      googleReviewUrl: bankeRecord?.googleReviewUrl || ""
    };
  }, [bankeRecord]);

  const liveItems = useMemo(() => {
    if (bankeRecord && Array.isArray(bankeRecord.items)) {
      return bankeRecord.items;
    }
    return BANKE_BIHARI_MENU_ITEMS;
  }, [bankeRecord]);

  const liveCategories = useMemo(() => {
    const baseCats =
      bankeRecord && Array.isArray(bankeRecord.categories) && bankeRecord.categories.length > 0
        ? bankeRecord.categories
        : BANKE_BIHARI_CATEGORIES.filter((c) => c !== "All");
    return ["All", ...baseCats];
  }, [bankeRecord]);

  const activeTemplateId =
    searchParams.get("template") || bankeRecord?.templateId || "poster";
  const themeClass =
    activeTemplateId && activeTemplateId !== "poster"
      ? `bb-theme-${activeTemplateId}`
      : "";

  useEffect(() => {
    document.title = `${liveBrand.name}${liveBrand.tagline ? ` — ${liveBrand.tagline}` : ""}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = "DineEQR | Digital QR Menu Platform by Black Cardinal";
    };
  }, [liveBrand.name, liveBrand.tagline]);

  // Increment real page views once per visit
  useEffect(() => {
    if (bankeRecord?.slug && trackedSlugRef.current !== bankeRecord.slug) {
      trackedSlugRef.current = bankeRecord.slug;
      incrementViews(bankeRecord.slug);
    }
  }, [bankeRecord?.slug, incrementViews]);

  // Category counts from live restaurant items
  const categoryCounts = useMemo(() => {
    const counts = { All: liveItems.length };
    liveCategories.forEach((cat) => {
      if (cat !== "All") {
        counts[cat] = liveItems.filter((item) => item.category === cat).length;
      }
    });
    return counts;
  }, [liveItems, liveCategories]);

  // Filtered Items
  const filteredItems = useMemo(() => {
    return liveItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesQuick =
        quickFilter === "all" ||
        (quickFilter === "featured" && item.featured) ||
        (quickFilter === "mini-pizza" &&
          (item.category === "Mini Pizza" || item.subGroup === "Mini Pizza" || item.name.toLowerCase().includes("(mini)"))) ||
        (quickFilter === "big-pizza" &&
          (item.category === "Big Pizza" || item.subGroup === "Big Pizza" || item.name.toLowerCase().includes("(big)")));

      const q = searchQuery.toLowerCase().trim();
      const altQ = q.includes("small") ? q.replace(/\bsmall\b/g, "mini") : "";
      const matchesText = (needle) =>
        item.name.toLowerCase().includes(needle) ||
        (item.description && item.description.toLowerCase().includes(needle)) ||
        item.category.toLowerCase().includes(needle) ||
        (item.subGroup && item.subGroup.toLowerCase().includes(needle));
      const matchesSearch = !q || matchesText(q) || (altQ && matchesText(altQ));

      return matchesCategory && matchesQuick && matchesSearch;
    });
  }, [liveItems, activeCategory, quickFilter, searchQuery]);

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
    const categoryOrder = liveCategories.filter((c) => c !== "All");

    categoryOrder.forEach((cat) => {
      const catItems = filteredItems.filter((i) => i.category === cat);
      if (catItems.length > 0) {
        sections.push({ category: cat, items: catItems });
      }
    });

    // Include any item whose category wasn't explicitly listed in liveCategories
    const uncategorized = filteredItems.filter((i) => !categoryOrder.includes(i.category));
    if (uncategorized.length > 0) {
      sections.push({ category: "More Dishes", items: uncategorized });
    }

    return sections;
  }, [activeCategory, searchQuery, quickFilter, filteredItems, liveCategories]);

  // Hide unpublished/inactive restaurant menu
  if (bankeRecord && (bankeRecord.active === false || bankeRecord.status === "inactive" || bankeRecord.status === "draft")) {
    return (
      <div className="public-menu-notfound">
        <div className="notfound-card">
          <BrandLogo size="md" />
          <h2>Menu Temporarily Inactive</h2>
          <p>
            The digital menu for <strong>{liveBrand.name}</strong> is currently unpublished or undergoing revisions.
          </p>
          <div className="notfound-actions">
            <Link to="/" className="btn btn-primary">
              Return to DineEQR Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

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

  const waDirectUrl = liveBrand.whatsapp
    ? `https://wa.me/${liveBrand.whatsapp}?text=${encodeURIComponent(
        `Hello ${liveBrand.name}! I am checking your digital menu and would like to place an order.`
      )}`
    : "";

  const isInstaEnabled = bankeRecord ? bankeRecord.instagramEnabled !== false : true;
  const safeInstaUrl = isInstaEnabled
    ? sanitizeInstagramUrl(bankeRecord?.instagramUrl ?? BANKE_BIHARI_BRAND.instagramUrl)
    : "";
  const safeGoogleUrl =
    liveBrand.googleReviewEnabled && liveBrand.googleReviewUrl
      ? sanitizeGoogleReviewUrl(liveBrand.googleReviewUrl)
      : "";

  return (
    <div className={`bb-menu-shell ${themeClass}`}>
      {/* Sticky Top Bar */}
      <header className="bb-top-nav">
        <div className="bb-container bb-top-nav-inner">
          <Link
            to="/banke-bihari-fast-food"
            className="bb-nav-brand"
            title={`${liveBrand.name} Digital Menu`}
          >
            <div className="bb-nav-brand-logo">{liveBrand.logoEmoji}</div>
            <div className="bb-nav-brand-text">
              <span className="bb-nav-title">{liveBrand.name}</span>
              {liveBrand.tagline && <span className="bb-nav-tagline">{liveBrand.tagline}</span>}
            </div>
          </Link>

          <div className="bb-nav-actions">
            <InstagramFollowButton
              url={safeInstaUrl}
              restaurantName={liveBrand.name}
              variant="nav"
              label="Follow"
            />
            {waDirectUrl && (
              <a
                href={waDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-nav-wa-btn"
                title="Order on WhatsApp"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>Order</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Compact Brand Header */}
      <BankeBihariHeroSection brand={liveBrand} customInstagramUrl={safeInstaUrl} />

      {/* Sticky Category Tabs & Search */}
      <div ref={menuSectionRef} id="banke-bihari-menu-section">
        <BankeBihariCategoryTabs
          categories={liveCategories}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setSearchQuery("");
            setQuickFilter("all");
          }}
          categoryCounts={categoryCounts}
          categoryEmojiMap={categoryEmojiMap}
          items={liveItems}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          quickFilter={quickFilter}
          onQuickFilterChange={(filterId) => {
            setQuickFilter(filterId);
            if (filterId === "mini-pizza") {
              setActiveCategory("Mini Pizza");
            } else if (filterId === "big-pizza") {
              setActiveCategory("Big Pizza");
            }
          }}
        />
      </div>

      {/* Menu Section */}
      <main className="bb-menu-list-section">
        <div className="bb-container">
          {filteredItems.length === 0 ? (
            <div className="bb-empty-products">
              <Utensils size={34} style={{ color: "var(--bb-accent)", marginBottom: "10px" }} />
              <h3>No dishes match your filter</h3>
              <p>Try clearing search keywords or switching category tabs.</p>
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
                <section key={sec.category} className="bb-category-block">
                  <div className="bb-category-strip-header">
                    <div className="bb-strip-title-row">
                      <span className="bb-strip-icon" aria-hidden="true">
                        {categoryEmojiMap[sec.category] || "🍴"}
                      </span>
                      <h2 className="bb-strip-title">{sec.category}</h2>
                    </div>
                    <span className="bb-strip-count">
                      {sec.items.length} {sec.items.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="bb-category-items-rows">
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
                  </div>
                </section>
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
            aria-label={`Open order tray with ${totalCartCount} items totaling ₹${totalCartAmount}`}
            initial={{ opacity: 0, y: 32, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 32, x: "-50%" }}
            transition={{ duration: 0.22 }}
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
                <small>Tap for Direct WhatsApp Order</small>
              </div>
            </div>

            <div className="bb-tray-right">
              <span>Direct Order</span>
              <ChevronRight size={15} aria-hidden="true" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Public Footer */}
      <footer className="bb-public-footer">
        <div className="bb-container bb-footer-inner">
          <div className="bb-footer-brand-title">{liveBrand.name}</div>
          {(liveBrand.tagline || liveBrand.owner) && (
            <p className="bb-footer-sub">
              {[
                liveBrand.tagline,
                liveBrand.owner
                  ? `Owner: ${liveBrand.owner}${liveBrand.experience ? ` (${liveBrand.experience})` : ""}`
                  : ""
              ]
                .filter(Boolean)
                .join(" • ")}
            </p>
          )}

          {(liveBrand.location || liveBrand.city || liveBrand.openingHours) && (
            <div className="bb-footer-meta">
              {(liveBrand.location || liveBrand.city) && (
                <span>📍 {[liveBrand.location, liveBrand.city].filter(Boolean).join(", ")}</span>
              )}
              {liveBrand.openingHours && <span>🕒 {liveBrand.openingHours}</span>}
            </div>
          )}

          <div className="bb-footer-cta-row">
            {waDirectUrl && (
              <a
                href={waDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-footer-wa-cta"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp Order: {liveBrand.phoneDisplay}</span>
              </a>
            )}

            <InstagramFollowButton
              url={safeInstaUrl}
              restaurantName={liveBrand.name}
              variant="pill"
              label="Follow us on Instagram"
            />

            {safeGoogleUrl && (
              <a
                href={safeGoogleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-footer-google-cta"
              >
                <Star size={15} fill="#FBBC05" color="#FBBC05" aria-hidden="true" />
                <span>Rate Us on Google</span>
                <ExternalLink size={12} aria-hidden="true" />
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
        restaurant={liveBrand}
      />
    </div>
  );
}
