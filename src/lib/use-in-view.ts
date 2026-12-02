"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref + boolean tuple. The boolean flips to `true` the first time
 * the referenced element scrolls into view, then stays true.
 *
 * Replaces the IntersectionObserver useEffect boilerplate that was duplicated
 * across ~15 components in this codebase.
 *
 * `threshold` means "reveal once the element's top has come this far up from
 * the bottom of the screen" (0.15 = the bottom 15% of the viewport), not "once
 * this share of the element is visible". A ratio can never be met by an
 * element taller than viewport ÷ threshold: a long blog post on a phone is
 * ~10,000px tall, so 15% of it never fits on an 812px screen and the whole
 * article stayed at opacity 0 for mobile visitors (Dec 2026). A bottom
 * rootMargin with threshold 0 works at any height.
 */
export function useInView<T extends Element = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.15 }
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer support, or the visitor asked for less motion: show it now.
    const reduceMotion =
      document.documentElement.getAttribute("data-motion") === "paused" ||
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (typeof IntersectionObserver === "undefined" || reduceMotion) {
      // Deferred so the state update doesn't run synchronously in the effect.
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    const t = typeof options.threshold === "number" ? options.threshold : 0.15;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Already scrolled past it (reload mid-page, or a #anchor link):
        // reveal too, so nothing above the reader stays invisible.
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        root: options.root,
        rootMargin: options.rootMargin ?? `0px 0px -${Math.round(t * 100)}% 0px`,
        threshold: 0,
      }
    );
    observer.observe(node);
    return () => observer.disconnect();
    // We intentionally don't depend on `options` — components pass an inline
    // object literal which would re-create the observer on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, visible];
}
