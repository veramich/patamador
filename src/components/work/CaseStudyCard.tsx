"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export type CaseStudy = {
  slug: string;
  name: string;
  blurb: string;
  /** Screenshot cropped from the top so the site's own nav bar stays visible. */
  screenshot: string;
  /** Textured color swatch sitting behind the screenshot. */
  swatch: string;
  /** Describes the screenshot for screen readers. */
  screenshotAlt: string;
  /** What I did on the project, shown under the blurb as "My Roles". */
  roles: string;
  /** When set, the case study is still being written — show "Coming soon". */
  comingSoon?: boolean;
  /** Live URL of the finished website, if there is one to link out to. */
  website?: string;
};

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const shotRef = useRef<HTMLDivElement>(null);

  // Grow the screenshot 16px taller while the page is scrolling, then settle it
  // back once scrolling stops. The window is anchored at its bottom, so the
  // extra height pushes the top edge up 16px while the bottom stays flush.
  // Styles are written straight to the node rather than via state — this is
  // purely visual, so re-rendering every card on every scroll tick is waste.
  //
  // The same lift also runs on hover, expressed in CSS on the card (see the
  // `group-hover:` classes below). The two coexist: while scrolling, these
  // inline styles override the hover classes; once scrolling settles the inline
  // styles are cleared and hover takes back over. Scroll is intentionally NOT
  // gated to any device — some desktops are touchscreens — whereas the hover
  // lift is gated to hover-capable pointers in the CSS.
  useEffect(() => {
    const shot = shotRef.current;
    if (!shot) return;

    // Respect reduced motion: keep the resting state, skip the scroll lift.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let settleTimer: ReturnType<typeof setTimeout>;

    const onScroll = () => {
      shot.style.height = "calc(78% + 16px)";
      shot.style.boxShadow = "0 -10px 44px rgba(255,255,255,0.6)";
      // Each scroll event pushes the settle back, so the lift holds for as long
      // as the user keeps scrolling.
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        shot.style.height = "";
        shot.style.boxShadow = "";
      }, 150);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(settleTimer);
    };
  }, []);

  // The ENTIRE card is the link. There are no other interactive elements inside
  // (the images are decorative, "Learn More" is plain text styled as a pill),
  // so a single wrapping <Link> is valid and makes the whole surface clickable
  // with no overlay tricks. `group` lets the card's own hover drive the lift.
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group block rounded-[1.5rem] bg-cream-200/60 px-6 py-10 text-center transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
    >
      {/* Capped at max-w-prose so the swatch lines up flush with the blurb
          below it — same cap, so the two stay locked together. */}
      <div className="relative mx-auto aspect-4/3 w-full max-w-prose overflow-hidden rounded-[1rem]">
        <Image
          src={study.swatch}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 26rem"
          className="object-cover"
        />

        <div
          ref={shotRef}
          className="absolute inset-x-0 bottom-0 mx-auto h-[78%] w-[72%] overflow-hidden rounded-t-[1rem] border-2 border-b-0 border-pine shadow-[0_-4px_32px_rgba(255,255,255,0.38)] transition-[height,box-shadow] duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:h-[calc(78%+16px)] [@media(hover:hover)]:group-hover:shadow-[0_-10px_44px_rgba(255,255,255,0.6)]"
        >
          <Image
            src={study.screenshot}
            alt={study.screenshotAlt}
            width={1290}
            height={2796}
            sizes="(max-width: 768px) 12rem, 18rem"
            className="h-auto w-full"
          />
        </div>
      </div>

      <h3 className="mt-6 text-2xl">{study.name}</h3>

      {/* Roles read as a caption on the title — subdued so they sit between the
          title and the blurb without competing with either. */}
      <p className="mx-auto mt-2 max-w-prose text-[0.85rem] leading-snug opacity-75">
        {study.roles}
      </p>

      <p className="mx-auto mt-3 max-w-prose text-[0.95rem] leading-relaxed">
        {study.blurb}
      </p>

      {/* Visual affordance only — the whole card is already the link, so this is
          a styled span, not a nested anchor. It shares the card's hover via
          `group-hover` so it reacts wherever the pointer is on the card. */}
      <span className="btn btn-primary mx-auto mt-7 flex w-full max-w-[18rem] group-hover:bg-pine-700">
        {study.comingSoon ? "Coming Soon" : "Learn More"}
      </span>
    </Link>
  );
}
