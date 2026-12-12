import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

export default function BankeBihariCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  categoryCounts,
  searchQuery,
  onSearchChange,
  quickFilter,
  onQuickFilterChange
}) {
  const tabsScrollRef = useRef(null);
  const activeTabRef = useRef(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Auto-scroll active category tab into view on mobile
  useEffect(() => {
    if (activeTabRef.current && tabsScrollRef.current) {
      const container = tabsScrollRef.current;
      const activeEl = activeTabRef.current;
      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      if (activeRect.left < containerRect.left || activeRect.right > containerRect.right) {
        const scrollOffset =
          activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
        container.scrollTo({ left: scrollOffset, behavior: "smooth" });
      }
    }
  }, [activeCategory]);

  const filterButtons = [
    { id: "all", label: "All Items" },
    { id: "featured", label: "⭐ Bestsellers" },
    { id: "mini-pizza", label: "🍕 Mini Pizza" },
    { id: "big-pizza", label: "🍕 Big Pizza" }
  ];

  return (
    <div className="bb-sticky-filter-wrapper">
      <div className="bb-container">
        {/* Search + Quick Filters */}
        <div className="bb-filter-top-bar">
          <motion.div
            className={`bb-search-box ${isSearchFocused ? "is-focused" : ""}`}
            animate={{
              boxShadow: isSearchFocused
                ? "0 0 0 2px rgba(250, 204, 21, 0.55), 0 4px 15px rgba(0, 0, 0, 0.35)"
                : "0 0 0 1px rgba(250, 204, 21, 0.25)"
            }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ color: isSearchFocused ? "#FACC15" : "rgba(255, 253, 247, 0.5)" }}
              className="bb-search-icon-wrap"
            >
              <Search size={15} />
            </motion.div>

            <input
              type="text"
              placeholder="Search pizza, patties, burger, chawmin, maggi, shake..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              aria-label="Search Banke Bihari Fast Food menu"
            />

            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  type="button"
                  className="bb-search-clear-btn"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  whileTap={{ scale: 0.85 }}
                >
                  <X size={13} />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Quick Filters */}
          <div className="bb-quick-toggle-bar">
            {filterButtons.map((btn) => (
              <motion.button
                key={btn.id}
                type="button"
                className={`bb-filter-pill ${quickFilter === btn.id ? "is-active" : ""}`}
                onClick={() => onQuickFilterChange(btn.id)}
                whileTap={{ scale: 0.94 }}
              >
                {btn.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bb-category-tabs-track" ref={tabsScrollRef}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat && !searchQuery;
            const count = categoryCounts[cat] || 0;

            return (
              <button
                key={cat}
                ref={isActive ? activeTabRef : null}
                type="button"
                className={`bb-cat-tab ${isActive ? "is-active" : ""}`}
                onClick={() => onSelectCategory(cat)}
              >
                <span>{cat}</span>
                {count > 0 && <span className="bb-cat-count">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
