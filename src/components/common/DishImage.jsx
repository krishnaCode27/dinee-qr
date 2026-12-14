import React, { useState, useEffect } from "react";
import { UtensilsCrossed, Coffee, Pizza, Sandwich, Soup, CupSoda } from "lucide-react";
import { sanitizeImageUrl } from "../../utils/security";

function getCategoryPlaceholderIcon(category = "") {
  const normalized = category.toLowerCase();
  if (normalized.includes("pizza")) return Pizza;
  if (normalized.includes("sandwich") || normalized.includes("burger") || normalized.includes("wrap") || normalized.includes("roll")) {
    return Sandwich;
  }
  if (normalized.includes("coffee") || normalized.includes("kulhad") || normalized.includes("tea")) {
    return Coffee;
  }
  if (normalized.includes("shake") || normalized.includes("drink") || normalized.includes("beverage")) {
    return CupSoda;
  }
  if (normalized.includes("maggi") || normalized.includes("chowmein") || normalized.includes("chawmin") || normalized.includes("noodle") || normalized.includes("soup")) {
    return Soup;
  }
  return UtensilsCrossed;
}

/**
 * Accessible, layout-shift-safe dish image with automatic neutral fallback
 * whenever an image URL is missing or fails to load.
 */
export default function DishImage({
  src,
  alt,
  category = "",
  className = "",
  wrapperClassName = "",
  priority = false
}) {
  const safeSrc = sanitizeImageUrl(src);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [safeSrc]);

  const PlaceholderIcon = getCategoryPlaceholderIcon(category);

  if (!safeSrc || errored) {
    return (
      <div
        className={`dish-neutral-placeholder ${wrapperClassName}`}
        role="img"
        aria-label={alt ? `${alt} food placeholder` : "Dish placeholder"}
      >
        <PlaceholderIcon size={20} strokeWidth={1.75} aria-hidden="true" />
        {alt && <span className="dish-placeholder-name">{alt}</span>}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt || "Menu dish"}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setErrored(true)}
      className={`${className} ${loaded ? "is-loaded" : "is-loading"}`.trim()}
    />
  );
}
