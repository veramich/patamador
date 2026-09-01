"use client";

import { useEffect, useState } from "react";

/**
 * Floating "back to top" pill that appears once the visitor has scrolled past
 * roughly one viewport. Rendered once in the root layout, so it covers every
 * page — short pages simply never scroll far enough to reveal it.
 */
// How far above its resting spot the button may be pushed, in pixels. Matches
// the gap between `bottom-8` (2rem) and `bottom-24` (6rem).
const MAX_LIFT = 64;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [lift, setLift] = useState(0);

  useEffect(() => {
    // Show the button after ~one screen of scrolling, but only on pages with
    // enough content left to make jumping back up worthwhile.
    const update = () => {
      const scrolled = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrolled > window.innerHeight * 0.75 && scrollable > 240);

      // Ride up ahead of the footer so the contact icons stay clear, but stop
      // once we've risen MAX_LIFT — beyond that the footer simply passes under.
      const footer = document.getElementById("site-footer");
      const overlap = footer
        ? window.innerHeight - footer.getBoundingClientRect().top
        : 0;
      setLift(Math.min(Math.max(overlap, 0), MAX_LIFT));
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
      style={{ transform: `translateY(${visible ? -lift : -lift + 12}px)` }}
      className={`fixed bottom-8 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-pill bg-gold text-pine shadow-[0_8px_20px_-8px_rgba(13,44,41,0.8)] transition-all duration-200 hover:bg-gold-600 md:right-8 ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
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
