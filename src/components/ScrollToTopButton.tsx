"use client";

import { useEffect, useState } from "react";

/**
 * Floating "back to top" pill that appears once the visitor has scrolled past
 * roughly one viewport. Rendered once in the root layout, so it covers every
 * page — short pages simply never scroll far enough to reveal it.
 */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show the button after ~one screen of scrolling, but only on pages with
    // enough content left to make jumping back up worthwhile.
    const update = () => {
      const scrolled = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrolled > window.innerHeight * 0.75 && scrollable > 240);
    };

    // Catch the case where the page loads already scrolled (a refresh partway
    // down, or an anchor link). Deferred a frame so we're subscribing to the
    // browser's scroll position rather than setting state during the effect.
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollToTop = () => {
    // Honor the same reduced-motion preference the global stylesheet respects.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      // Kept out of the tab order and hidden from assistive tech while
      // off-screen — there's already a "Skip to content" link for keyboards.
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-pill bg-pine text-cream shadow-[0_8px_20px_-8px_rgba(13,44,41,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-pine-700 md:bottom-8 md:right-8 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUpIcon />
    </button>
  );
}

function ArrowUpIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 19V5M6 11l6-6 6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
