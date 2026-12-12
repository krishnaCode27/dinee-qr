import React, { useRef, useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import useTypingSuggestions from "../../hooks/useTypingSuggestions";

export default function BankeBihariCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  categoryCounts,
  categoryEmojiMap = {},
  items = [],
  searchQuery,
  onSearchChange,
  quickFilter,
  onQuickFilterChange
}) {
  const tabsScrollRef = useRef(null);
  const activeTabRef = useRef(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const typedDishName = useTypingSuggestions(items, Boolean(searchQuery));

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
    { id: "all", label: "All Dishes" },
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
              <Search size={15} aria-hidden="true" />
            </div>

            <div className="bb-search-input-wrap">
              {!searchQuery && (
                <span
                  className={`bb-search-typing-placeholder ${isSearchFocused ? "is-dimmed" : ""}`}
                  aria-hidden="true"
                >
                  <span className="bb-search-prefix">Search</span>
                  <span className="bb-search-typed-item">{`"${typedDishName}"`}</span>
                  {!isSearchFocused && <span className="bb-typing-cursor" />}
                </span>
              )}

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                aria-label="Search menu items"
              />
            </div>

            {searchQuery && (
              <button
                type="button"
                className="bb-search-clear-btn"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="bb-quick-toggle-bar">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`bb-filter-pill ${quickFilter === btn.id ? "is-active" : ""}`}
                onClick={() => onQuickFilterChange(btn.id)}
                aria-pressed={quickFilter === btn.id}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Readable Horizontal Category Tabs */}
        <div
          className="bb-category-tabs-track"
          ref={tabsScrollRef}
          role="tablist"
          aria-label="Food categories"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat && !searchQuery;
            const count = categoryCounts[cat] || 0;
            const icon = cat === "All" ? "🍽️" : categoryEmojiMap[cat] || "";

            return (
              <button
                key={cat}
                ref={isActive ? activeTabRef : null}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`bb-cat-tab ${isActive ? "is-active" : ""}`}
                onClick={() => onSelectCategory(cat)}
              >
                {icon && (
                  <span className="bb-cat-emoji" aria-hidden="true">
                    {icon}
                  </span>
                )}
                <span className="bb-cat-label">{cat}</span>
                {count > 0 && <span className="bb-cat-count">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
