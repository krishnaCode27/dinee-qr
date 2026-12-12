import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Star,
  Instagram,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  MapPin,
  Clock,
  Eye,
  Check
} from "lucide-react";

export default function DemoSection() {
  const [activeCategory, setActiveCategory] = useState("Pizza");
  const [searchQuery, setSearchQuery] = useState("");

  const sampleCategories = [
    "Pizza",
    "Patties",
    "Burger",
    "Kulhad Special",
    "Coffee Cold"
  ];

  const sampleDishes = [
    {
      id: "demo-1",
      name: "Special Banke Bihari (Big Pizza)",
      category: "Pizza",
      price: 199,
      dietary: "veg",
      description: "Our signature loaded large pizza packed with double cheese, paneer, sweet corn, special sauces and veggies.",
      image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "demo-2",
      name: "Sp. Cheese Paneer Patties",
      category: "Patties",
      price: 70,
      dietary: "veg",
      description: "Generous paneer cubes, melted cheese, veggies and special sauces inside crispy flaky puff patties.",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "demo-3",
      name: "Cheese Tandoori Paneer Burger",
      category: "Burger",
      price: 89,
      dietary: "veg",
      description: "Rich tandoori spiced paneer patty, melted cheese, smoky tandoori mayo and fresh crisp veggies.",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "demo-4",
      name: "Kulhad Pizza",
      category: "Kulhad Special",
      price: 60,
      dietary: "veg",
      description: "Cheesy bread chunks, pizza sauce, paneer, sweet corn & herbs baked to gooey perfection in a kulhad.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "demo-5",
      name: "Chocolate Cold Coffee",
      category: "Coffee Cold",
      price: 80,
      dietary: "veg",
      description: "Frothy iced cold coffee swirled with rich chocolate syrup and cocoa.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop&q=80",
      featured: true
    }
  ];

  const filtered = sampleDishes.filter((dish) => {
    const matchesCat = activeCategory === dish.category;
    const matchesQuery = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return (searchQuery ? matchesQuery : matchesCat);
  });

  return (
    <section className="section-padding landing-section live-demo-section" id="demo">
      <div className="landing-container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <Eye size={14} className="text-coral" />
            <span>INTERACTIVE RESTAURANT DEMO</span>
          </div>
          <h2 className="section-title">
            See How Your Menu Looks in Action
          </h2>
          <p className="section-desc">
            Explore a live interactive preview of a DineEQR contactless digital menu. Test category tabs, dish cards, and our brand-new Google Review and Instagram integration.
          </p>
        </div>

        {/* Live Demo Device Simulator */}
        <div className="demo-simulator-wrapper">
          <div className="demo-device-frame">
            {/* Device Browser Header */}
            <div className="demo-device-topbar">
              <div className="device-controls">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="device-url-bar">
                <span>dineeqr.in/banke-bihari-fast-food</span>
                <span className="demo-sample-pill">Live Digital Menu</span>
              </div>
            </div>

            {/* Menu Header Inside Simulator */}
            <div className="demo-menu-content">
              <div className="demo-hero-banner">
                <div className="demo-rest-identity">
                  <div className="demo-avatar">🍕</div>
                  <div>
                    <h3 className="demo-rest-name">Banke Bihari Fast Food</h3>
                    <p className="demo-rest-sub">100% Pure Veg Fast Food • Morena</p>
                    <div className="demo-rest-meta">
                      <span><MapPin size={12} /> Jivaji Ganj, Morena</span>
                      <span><Clock size={12} /> 11:00 AM – 10:30 PM</span>
                    </div>
                  </div>
                </div>

                {/* Social & Review Promotion Buttons */}
                <div className="demo-social-buttons-row">
                  <a
                    href="https://search.google.com/local/writereview"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="demo-social-btn google-badge-btn"
                    title="Customers tap this to leave a Google review"
                  >
                    <Star size={15} fill="#FBBC05" color="#FBBC05" />
                    <span>Rate Us on Google</span>
                    <ExternalLink size={12} />
                  </a>

                  <a
                    href="https://www.instagram.com/banke_bihari_fastfood_adda?knvt=MWdrYmVxbnYwZ2cybg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="demo-social-btn instagram-badge-btn"
                    title="Customers tap this to follow your Instagram"
                  >
                    <Instagram size={15} />
                    <span>Follow Us on Instagram</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Search Bar in Demo */}
              <div className="demo-search-bar">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search dishes (e.g. Pizza, Patties, Burger, Kulhad)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Category Filter Tabs */}
              <div className="demo-category-tabs">
                {sampleCategories.map((cat) => (
                  <button
                    key={cat}
                    className={`demo-tab-btn ${activeCategory === cat && !searchQuery ? "is-active" : ""}`}
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory(cat);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sample Food Dishes Grid */}
              <div className="demo-dishes-grid">
                {filtered.length > 0 ? (
                  filtered.map((dish) => (
                    <div key={dish.id} className="demo-dish-card">
                      <div className="demo-dish-image-wrap">
                        <img src={dish.image} alt={dish.name} loading="lazy" />
                        <span className={`demo-diet-tag ${dish.dietary}`}>
                          {dish.dietary === "veg" ? "Pure Veg" : "Non-Veg"}
                        </span>
                      </div>
                      <div className="demo-dish-info">
                        <div className="demo-dish-header">
                          <h4 className="demo-dish-title">{dish.name}</h4>
                          <span className="demo-dish-price">₹{dish.price}</span>
                        </div>
                        <p className="demo-dish-desc">{dish.description}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="demo-empty-state">
                    <p>No dishes matching "{searchQuery}" in this demo.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section Primary CTA */}
        <div className="demo-bottom-cta text-center">
          <div className="demo-cta-buttons-row" style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap", marginBottom: "12px" }}>
            <Link
              to="/banke-bihari-fast-food"
              className="btn btn-primary btn-xl"
            >
              🍕 Open Banke Bihari Fast Food Menu <ArrowUpRight size={18} />
            </Link>
          </div>
          <p className="demo-sub-note">
            Open full smartphone viewport to test animated product cards, size selectors, live order tray, and WhatsApp checkout.
          </p>
        </div>
      </div>
    </section>
  );
}
