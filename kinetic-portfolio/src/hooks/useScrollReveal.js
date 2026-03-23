import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and toggles visibility when it enters/leaves the viewport.
 * Re-triggers the animation when scrolling back up.
 *
 * @param {number} threshold - 0–1, fraction visible before triggering (default 0.15)
 * @param {string} rootMargin - CSS margin string to grow/shrink the root box
 */
export default function useScrollReveal(threshold = 0.15, rootMargin = "0px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, visible };
}
