import { useState, useEffect, useMemo } from "react";

/**
 * Typewriter dish-suggestion hook driven by actual restaurant menu items.
 * Automatically stops when the user starts typing a query.
 */
export default function useTypingSuggestions(items = [], disabled = false) {
  const suggestions = useMemo(() => {
    const names = (Array.isArray(items) ? items : [])
      .filter((item) => item && item.available !== false && item.name)
      .map((item) => item.name.trim())
      .filter((name, idx, arr) => name.length > 0 && arr.indexOf(name) === idx);

    if (names.length > 0) {
      return names.slice(0, 10);
    }
    return ["Pizza", "Patties", "Burger", "Maggi", "Cold Coffee"];
  }, [items]);

  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeWordIdx = suggestions.length > 0 ? wordIdx % suggestions.length : 0;
  const currentWord = suggestions[safeWordIdx] || "";

  useEffect(() => {
    if (disabled || !currentWord) return undefined;

    let delay = isDeleting ? 34 : 62;
    if (!isDeleting && charIdx >= currentWord.length) {
      delay = 1250;
    } else if (isDeleting && charIdx === 0) {
      delay = 240;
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
        setWordIdx((prev) => (prev + 1) % suggestions.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, currentWord, suggestions.length, disabled]);

  return currentWord.slice(0, Math.min(charIdx, currentWord.length));
}
