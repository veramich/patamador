import EmailLink from "./EmailLink";
import { EMAIL_ARIA_LABEL, LINKEDIN_URL } from "@/lib/site";

// Mirrors the nav link styling in Header.tsx so the icons pick up the same
// cream/gold hover. The SVGs use currentColor, so color is inherited.
const LINK_CLASS = "block text-cream/90 transition-colors hover:text-gold";

/**
 * Email + LinkedIn icons. Replaces the standalone /contact page — contact is
 * now reachable from the header, footer, and the Let's Work Together section.
 */
export default function ContactIcons({ className = "" }: { className?: string }) {
  // Only apply the default gap when the caller hasn't supplied one — two gap-*
  // classes in one list resolve by CSS source order, not by string order.
  const gap = /(^|\s)gap-/.test(className) ? "" : "gap-4";
  return (
    <ul className={`flex items-center ${gap} ${className}`}>
      <li>
        {/* Obfuscated so scrapers can't harvest the address */}
        <EmailLink aria-label={EMAIL_ARIA_LABEL} className={LINK_CLASS}>
          <MailIcon />
        </EmailLink>
      </li>
      <li>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className={LINK_CLASS}
        >
          <LinkedInIcon />
        </a>
      </li>
    </ul>
  );
}

// Both glyphs are drawn to fill the same 24px optical box, so they no longer
// need the per-icon size correction the old PNGs required.
const ICON_CLASS = "h-6 w-6";

function MailIcon() {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v.4l-10 5.9-10-5.9zM2 9.2l9.5 5.6a1 1 0 0 0 1 0L22 9.2v8.3a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.65h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.7c0-1.36-.03-3.11-2-3.11-2 0-2.31 1.48-2.31 3.01V21h-3.9z" />
    </svg>
  );
}
