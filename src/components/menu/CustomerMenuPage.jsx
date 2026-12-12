import React, { useEffect, useState, useMemo, useRef } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { TEMPLATES } from "../../data/seedData";
import BrandLogo, { CircularBrandLogo } from "../common/BrandLogo";
import DishImage from "../common/DishImage";
import InstagramFollowButton from "../common/InstagramFollowButton";
import OrderCartDrawer from "./OrderCartDrawer";
import useTypingSuggestions from "../../hooks/useTypingSuggestions";
import { sanitizeGoogleReviewUrl, sanitizeInstagramUrl, sanitizePhone, sanitizeImageUrl } from "../../utils/security";
import {
  Search,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  ArrowUpRight,
  Utensils,
  Share2,
  ChevronRight,
  ExternalLink,
  X
} from "lucide-react";

export default function CustomerMenuPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { restaurants, incrementViews, notify } = useApp();
  const previewTemplateId = searchParams.get("template");

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [dietFilter, setDietFilter] = useState("all");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState(false);
  const trackedSlugRef = useRef(null);

  // Find restaurant
  const restaurant = useMemo(() => {
    return restaurants.find((r) => r.slug === slug || r.id === slug);
  }, [restaurants, slug]);

  // Track page view once per slug
  useEffect(() => {
    if (restaurant?.slug && trackedSlugRef.current !== restaurant.slug) {
      trackedSlugRef.current = restaurant.slug;
      incrementViews(restaurant.slug);
    }
  }, [restaurant?.slug, incrementViews]);

  useEffect(() => {
    if (restaurant?.name) {
      document.title = `${restaurant.name} — Digital Menu | DineEQR`;
    }
    return () => {
      document.title = "DineEQR | Digital QR Menu Platform by Black Cardinal";
    };
  }, [restaurant?.name]);

  if (!restaurant) {
    return (
      <div className="public-menu-notfound">
        <div className="notfound-card">
          <BrandLogo size="md" />
          <h2>Menu Not Found</h2>
          <p>
            The digital menu link you scanned may have been updated or moved. Please ask your server for assistance.
          </p>
          <div className="notfound-actions">
            <Link to="/banke-bihari-fast-food" className="btn btn-primary">
              View Banke Bihari Fast Food Menu
            </Link>
            <Link to="/" className="btn btn-outline">
              Return to DineEQR Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Prevent unauthorized public access to unpublished or inactive menus
  if (restaurant.active === false || restaurant.status === "inactive" || restaurant.status === "draft") {
    return (
      <div className="public-menu-notfound">
        <div className="notfound-card">
          <BrandLogo size="md" />
          <h2>Menu Temporarily Inactive</h2>
          <p>
            The digital menu for <strong>{restaurant.name}</strong> is currently unpublished or undergoing revisions. Please check back soon or consult restaurant staff.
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

  // Template theme class
  const themeClassMap = {
    "premium-restaurant": "theme-premium",
    "modern-cafe": "theme-cafe",
    "street-food": "theme-street",
    "fine-dining": "theme-finedining",
    "bakery": "theme-bakery",
    "fast-food": "theme-fastfood",
    "minimal-menu": "theme-minimal",
    "colorful-food-menu": "theme-colorful"
  };
  const activeTemplateId =
    previewTemplateId && themeClassMap[previewTemplateId]
      ? previewTemplateId
      : restaurant.templateId;
  const activeThemeClass = themeClassMap[activeTemplateId] || "theme-premium";
  const activeTemplateMeta = TEMPLATES.find((t) => t.id === activeTemplateId);

  // Filter items
  const items = restaurant.items || [];
  const categories = restaurant.categories || [];
  const typedDishName = useTypingSuggestions(items, Boolean(searchQuery));

  const filteredItems = items.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiet = dietFilter === "all" || item.dietary === dietFilter;

    return matchesCat && matchesSearch && matchesDiet;
  });

  const featuredItems = items.filter((item) => item.featured && item.available);

  // Cart operations
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
    } else {
      setCart((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i)));
    }
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${restaurant.name} Digital Menu`,
        text: `Check out the menu for ${restaurant.name} on DineEQR`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setShareFeedback(true);
      setTimeout(() => setShareFeedback(false), 2000);
    }
  };

  return (
    <div className={`public-menu-shell ${activeThemeClass}`}>
      {/* Brand Header Bar */}
      <header className="public-menu-header">
        <div className="public-header-container">
          <Link to="/" className="public-brand-link">
            <CircularBrandLogo size={24} />
            <span className="public-brand-name">Dine<span className="text-coral">EQR</span></span>
          </Link>
          <div className="public-header-right">
            <button className="share-btn-pill" onClick={handleShare}>
              {shareFeedback ? <Check size={13} className="text-green" /> : <Share2 size={13} />}
              <span>{shareFeedback ? "Link Copied" : "Share"}</span>
            </button>
            <span className="public-tagline-chip desktop-only">Scan. Explore. Order.</span>
          </div>
        </div>
      </header>

      {/* Live Template Preview Strip (shown when ?template= is active) */}
      {previewTemplateId && activeTemplateMeta && (
        <div
          style={{
            background: "#111317",
            color: "#FFF7EB",
            padding: "8px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
            fontSize: "12.5px"
          }}
        >
          <span>
            🎨 Previewing Template: <strong style={{ color: "#FACC15" }}>{activeTemplateMeta.name}</strong>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <select
              aria-label="Switch menu template preview"
              value={activeTemplateId}
              onChange={(e) => setSearchParams({ template: e.target.value })}
              style={{
                background: "#1F242D",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
                padding: "4px 10px",
                fontSize: "12px"
              }}
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <Link
              to={`/admin/templates?template=${activeTemplateId}`}
              className="btn btn-primary btn-xs"
              style={{ textDecoration: "none" }}
            >
              Use This Template
            </Link>
          </div>
        </div>
      )}

      {/* Compact Mobile-First Hero Cover Banner */}
      <section
        className="public-restaurant-hero"
        style={{
          backgroundImage: sanitizeImageUrl(restaurant.coverImage)
            ? `linear-gradient(to bottom, rgba(17,19,23,0.45) 0%, rgba(17,19,23,0.88) 100%), url("${sanitizeImageUrl(restaurant.coverImage)}")`
            : "linear-gradient(135deg, #111317 0%, #202633 100%)"
        }}
      >
        <div className="public-hero-content">
          <div className="public-avatar-box">
            {restaurant.logo || "🍽️"}
          </div>

          <div className="public-rest-info">
            <div className="public-title-row">
              <h1 className="public-rest-title">{restaurant.name}</h1>
            </div>

            {(restaurant.tagline || restaurant.description) && (
              <p className="public-tagline-text">
                {restaurant.tagline || restaurant.description}
              </p>
            )}

            <div className="public-meta-chips">
              {(restaurant.address || restaurant.city) && (
                <div className="meta-chip">
                  <MapPin size={13} aria-hidden="true" />
                  <span>{restaurant.address ? `${restaurant.address}, ${restaurant.city}` : restaurant.city}</span>
                </div>
              )}
              {restaurant.openingHours && (
                <div className="meta-chip">
                  <Clock size={13} aria-hidden="true" />
                  <span>{restaurant.openingHours}</span>
                </div>
              )}
              {sanitizePhone(restaurant.phone) && (
                <a href={`tel:${sanitizePhone(restaurant.phone)}`} className="meta-chip phone-chip">
                  <Phone size={13} aria-hidden="true" />
                  <span>Call: {restaurant.phone}</span>
                </a>
              )}
            </div>

            {/* Social & Review Promotion Actions */}
            {((restaurant.googleReviewEnabled && sanitizeGoogleReviewUrl(restaurant.googleReviewUrl)) ||
              (restaurant.instagramEnabled !== false && sanitizeInstagramUrl(restaurant.instagramUrl))) && (
              <div className="public-social-badges-row">
                {restaurant.googleReviewEnabled && sanitizeGoogleReviewUrl(restaurant.googleReviewUrl) && (
                  <a
                    href={sanitizeGoogleReviewUrl(restaurant.googleReviewUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="public-social-pill google-pill"
                    title={`Rate ${restaurant.name} on Google`}
                  >
                    <span className="pill-star-icon" aria-hidden="true">⭐</span>
                    <span>Rate Us on Google</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
                {restaurant.instagramEnabled !== false && (
                  <InstagramFollowButton
                    url={restaurant.instagramUrl}
                    restaurantName={restaurant.name}
                    variant="pill"
                    label="Follow us on Instagram"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Menu Body */}
      <main className="public-menu-content">
        {/* Sticky Search, Dietary & Category Navigation Bar */}
        <div className="public-filter-sticky-bar">
          <div className={`public-search-wrap ${isSearchFocused ? "is-focused" : ""}`}>
            <Search size={15} className="public-search-icon" aria-hidden="true" />
            {!searchQuery && (
              <span
                className={`public-search-typing-placeholder ${isSearchFocused ? "is-dimmed" : ""}`}
                aria-hidden="true"
              >
                <span className="public-search-prefix">Search</span>
                <span className="public-search-typed-item">{`"${typedDishName}"`}</span>
                {!isSearchFocused && <span className="public-typing-cursor" />}
              </span>
            )}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              aria-label={`Search dishes in ${restaurant.name}`}
            />
            {searchQuery && (
              <button
                type="button"
                className="public-search-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="public-diet-filters">
            <button
              type="button"
              className={`diet-tab-btn ${dietFilter === "all" ? "is-active" : ""}`}
              onClick={() => setDietFilter("all")}
              aria-pressed={dietFilter === "all"}
            >
              All
            </button>
            <button
              type="button"
              className={`diet-tab-btn ${dietFilter === "veg" ? "is-active" : ""}`}
              onClick={() => setDietFilter("veg")}
              aria-pressed={dietFilter === "veg"}
            >
              <span className="diet-dot veg" /> Pure Veg
            </button>
            <button
              type="button"
              className={`diet-tab-btn ${dietFilter === "non-veg" ? "is-active" : ""}`}
              onClick={() => setDietFilter("non-veg")}
              aria-pressed={dietFilter === "non-veg"}
            >
              <span className="diet-dot non-veg" /> Non-Veg
            </button>
          </div>

          {/* Categories Horizontal Scroll (Sticky with search bar) */}
          <div className="public-categories-bar" role="tablist" aria-label="Menu categories">
            <button
              type="button"
              className={`cat-tab-btn ${activeCategory === "All" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("All")}
            >
              All Items
            </button>
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                className={`cat-tab-btn ${activeCategory === c ? "is-active" : ""}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Specials Strip (Shown only when real featured items exist) */}
        {activeCategory === "All" && !searchQuery && featuredItems.length > 0 && (
          <section className="public-featured-section">
            <div className="featured-section-title">
              <Sparkles size={16} className="text-coral" aria-hidden="true" />
              <span>Chef's Recommended Specials</span>
            </div>

            <div className="featured-dishes-scroll">
              {featuredItems.map((item) => {
                const inCartItem = cart.find((i) => i.id === item.id);

                return (
                  <div key={`featured-${item.id}`} className="featured-dish-card">
                    <div className="featured-dish-img-wrap">
                      <DishImage
                        src={item.image}
                        alt={item.name}
                        category={item.category}
                        className="featured-dish-img-el"
                      />
                    </div>
                    <div className="featured-dish-body">
                      <div className="featured-dish-top">
                        {item.dietary && <span className={`diet-dot ${item.dietary}`} />}
                        <span className="featured-badge-pill">Popular</span>
                      </div>
                      <h4 className="featured-dish-name">{item.name}</h4>
                      {item.description && (
                        <p className="featured-dish-desc">{item.description}</p>
                      )}

                      <div className="featured-dish-footer">
                        <strong className="featured-price">₹{item.price}</strong>
                        {inCartItem ? (
                          <div className="mini-qty-box">
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.id, inCartItem.quantity - 1)}
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              <Minus size={12} />
                            </button>
                            <span>{inCartItem.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.id, inCartItem.quantity + 1)}
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-primary btn-xs add-tray-btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Dishes List */}
        <section className="public-dishes-container">
          {filteredItems.length === 0 ? (
            <div className="public-empty-dishes">
              <Utensils size={36} aria-hidden="true" />
              <h4>No dishes found</h4>
              <p>Try clearing your search query or switching category and dietary filters.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: "12px" }}
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                  setDietFilter("all");
                }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="dishes-list-grid">
              {filteredItems.map((item, idx) => {
                const isAvailable = item.available !== false;
                const inCartItem = cart.find((i) => i.id === item.id);

                return (
                  <article
                    key={item.id}
                    className={`public-dish-card ${!isAvailable ? "is-sold-out" : ""}`}
                  >
                    <div className="dish-card-main">
                      {(item.dietary || item.featured || !isAvailable) && (
                        <div className="dish-header-row">
                          {item.dietary && <span className={`diet-dot ${item.dietary}`} />}
                          {item.featured && (
                            <span className="dish-chef-badge">Bestseller</span>
                          )}
                          {!isAvailable && (
                            <span className="dish-soldout-badge">Sold Out</span>
                          )}
                        </div>
                      )}

                      <h3 className="dish-name">{item.name}</h3>
                      {item.description && (
                        <p className="dish-description">{item.description}</p>
                      )}
                      <strong className="dish-price">₹{item.price}</strong>
                    </div>

                    <div className="dish-card-media">
                      <div className="dish-photo-wrap">
                        <DishImage
                          src={item.image}
                          alt={item.name}
                          category={item.category}
                          className="dish-photo-img"
                          priority={idx < 4}
                        />
                      </div>

                      {/* Add button below image */}
                      {isAvailable && (
                        <div className="dish-action-slot">
                          {inCartItem ? (
                            <div className="item-qty-selector">
                              <button
                                type="button"
                                onClick={() => handleUpdateQty(item.id, inCartItem.quantity - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                              >
                                <Minus size={13} />
                              </button>
                              <span>{inCartItem.quantity}</span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQty(item.id, inCartItem.quantity + 1)}
                                aria-label={`Increase ${item.name} quantity`}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm add-dish-btn"
                              onClick={() => handleAddToCart(item)}
                              aria-label={`Add ${item.name} to order tray`}
                            >
                              Add +
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom Social Engagement Box */}
        {((restaurant.googleReviewEnabled && sanitizeGoogleReviewUrl(restaurant.googleReviewUrl)) ||
          (restaurant.instagramEnabled !== false && sanitizeInstagramUrl(restaurant.instagramUrl))) && (
          <div className="menu-bottom-engagement-box">
            <h4>Connect with {restaurant.name}</h4>
            <p>Stay updated on specials or share your dining feedback directly with us.</p>
            <div className="engagement-buttons-row">
              {restaurant.googleReviewEnabled && sanitizeGoogleReviewUrl(restaurant.googleReviewUrl) && (
                <a
                  href={sanitizeGoogleReviewUrl(restaurant.googleReviewUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-action-btn google-review-btn"
                >
                  <span className="btn-star" aria-hidden="true">⭐</span>
                  <span>Rate Us on Google</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              {restaurant.instagramEnabled !== false && (
                <InstagramFollowButton
                  url={restaurant.instagramUrl}
                  restaurantName={restaurant.name}
                  variant="banner"
                  label="Follow us on Instagram"
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Order Tray Bar (Mobile / Tablet bottom bar) */}
      {totalCartCount > 0 && (
        <div className="floating-cart-bar">
          <div className="floating-cart-inner" onClick={() => setIsCartOpen(true)}>
            <div className="floating-cart-left">
              <div className="cart-badge-icon">
                <ShoppingBag size={18} />
                <span className="cart-bubble">{totalCartCount}</span>
              </div>
              <div className="cart-totals-preview">
                <strong>₹{totalCartAmount}</strong>
                <small>{totalCartCount} {totalCartCount === 1 ? "item" : "items"}</small>
              </div>
            </div>

            <div className="floating-cart-right">
              <span>Direct Order on WhatsApp</span>
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Public Footer */}
      <footer className="public-menu-footer">
        <div className="footer-bird-icon" style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
          <CircularBrandLogo size={38} />
        </div>
        <p className="footer-thanks">Thanks for dining with us at {restaurant.name}!</p>
        <div className="footer-brand-credit">
          <span>Powered by <strong>DineEQR</strong> by <strong>Black Cardinal</strong></span>
          <span className="dot-sep">•</span>
          <span>Scan. Explore. Order.</span>
        </div>
        <Link to="/" className="footer-create-link">
          Create a contactless digital menu for your restaurant <ArrowUpRight size={13} />
        </Link>
      </footer>

      {/* Order Tray Drawer */}
      <OrderCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        restaurant={restaurant}
      />
    </div>
  );
}
