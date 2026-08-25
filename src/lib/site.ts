/**
 * Single source of truth for site-wide identity.
 *
 * Everything that names the site or points at its domain reads from here —
 * metadata, sitemap, robots, manifest, JSON-LD, and the contact page — so none
 * of these values should be re-typed inline anywhere else.
 */

export const SITE_URL = "https://patamador.com";

export const SITE_NAME = "Patricia Amador";

export const ROLE = "Product Designer";

export const SITE_TITLE = `${SITE_NAME} — ${ROLE}`;

export const SITE_DESCRIPTION =
  "Product designer with four years of freelance experience in research, UX design, and full-stack development. Looking to bring design and development skills to a full-time team.";

/**
 * Split into parts so the address is never a harvestable string in the
 * statically exported HTML. EmailLink reassembles it in the browser after
 * hydration, which most scrapers — reading raw HTML without running JS —
 * won't see.
 */
export const EMAIL_USER = "amador.patricia";
export const EMAIL_DOMAIN = "hotmail.com";

/** Spoken form for aria-label, so screen readers don't read punctuation. */
export const EMAIL_ARIA_LABEL = "Email amador dot patricia at hotmail dot com";

export const LINKEDIN_URL = "https://www.linkedin.com/in/patamador";
