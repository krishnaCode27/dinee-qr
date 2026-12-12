import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

const SEARCH_SUGGESTIONS = [
  "Sp. Banke Bihari Pizza",
  "Sp Paneer Patties",
  "Cheese Burger",
  "Kulhad Maggi",
  "Cold Coffee",
  "Paneer Wrap Roll",
  "Chawmin",
  "Ultimate Sandwich"
];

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
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter item animation in search bar when idle
  useEffect(() => {
    if (searchQuery || isSearchFocused) return undefined;

    const currentWord = SEARCH_SUGGESTIONS[suggestionIdx];
    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIdx === currentWord.length) {
      delay = 1400;
    } else if (isDeleting && charIdx === 0) {
      delay = 260;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIdx < currentWord.length) {
          setCharIdx((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charIdx > 0) {
        setCharIdx((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setSuggestionIdx((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, suggestionIdx, searchQuery, isSearchFocused]);

  const typedDishName = SEARCH_SUGGESTIONS[suggestionIdx].slice(0, charIdx);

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
          <div className={`bb-search-box ${isSearchFocused ? "is-focused" : ""}`}>
            <div className="bb-search-icon-wrap">
              <Search size={15} />
            </div>

            <div className="bb-search-input-wrap">
              {!searchQuery && !isSearchFocused && (
                <span className="bb-search-typing-placeholder" aria-hidden="true">
                  <span className="bb-search-prefix">Search</span>
                  <span className="bb-search-typed-item">{`"${typedDishName}"`}</span>
                  <span className="bb-typing-cursor" />
                </span>
              )}

              <input
                type="text"
                placeholder={
                  isSearchFocused ? "Type dish name (e.g. Pizza, Patties, Maggi)..." : ""
                }
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                aria-label="Search Banke Bihari Fast Food menu"
              />
            </div>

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
          </div>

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

        {/* Category Tabs with Shared Animated Pill Indicator */}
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
                {isActive && (
                  <motion.span
                    layoutId="bbActiveCatPill"
                    className="bb-cat-active-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="bb-cat-tab-inner">
                  <span>{cat}</span>
                  {count > 0 && <span className="bb-cat-count">{count}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
