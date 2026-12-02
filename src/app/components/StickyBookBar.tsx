"use client";

import { useEffect, useState } from "react";

/**
 * The fixed "Book a free call" bar on phones. It slides away while the
 * booking calendar (#book) or the page footer is on screen: there it would
 * cover the bottom of the Calendly widget and the footer links, and the
 * visitor is already where the button would take them (mobile audit, Dec
 * 2026). Without IntersectionObserver it simply stays put.
 */
export default function StickyBookBar({
  className,
  children,
  stickyCta = false,
}: {
  className: string;
  children: React.ReactNode;
  /** Adds data-sticky-cta, which globals.css uses to pad the page bottom. */
  stickyCta?: boolean;
}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = [document.getElementById("book"), ...document.querySelectorAll("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement
    );
    if (!targets.length) return;
    const onScreen = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) onScreen.set(e.target, e.isIntersecting);
      setHidden([...onScreen.values()].some(Boolean));
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <aside
      aria-label="Book a free call"
      {...(stickyCta ? { "data-sticky-cta": "" } : {})}
      inert={hidden}
      className={`${className} transition-transform duration-300 ease-out ${hidden ? "translate-y-full" : "translate-y-0"}`}
    >
      {children}
    </aside>
  );
}
