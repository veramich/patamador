"use client";

import { useEffect, useState, type ReactNode } from "react";
import { EMAIL_USER as USER, EMAIL_DOMAIN as DOMAIN } from "@/lib/site";

// Email obfuscation: the address is split into parts (see lib/site.ts) so it
// never appears as a harvestable string in the statically-exported HTML. It's
// reassembled in the browser (after hydration) and only then wired up as a
// mailto: link, which most scrapers — that read raw HTML and don't run JS —
// won't see.

type EmailLinkProps = {
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

export default function EmailLink({ children, ...rest }: EmailLinkProps) {
  const [href, setHref] = useState<string | undefined>(undefined);

  useEffect(() => {
    setHref(`mailto:${USER}@${DOMAIN}`);
  }, []);

  // Before hydration there's no href, so the anchor isn't focusable or
  // keyboard-activatable on its own — role/tabIndex restore both, and the
  // handlers navigate directly rather than relying on default anchor behavior.
  const open = () => {
    window.location.href = `mailto:${USER}@${DOMAIN}`;
  };

  return (
    <a
      href={href}
      role={href ? undefined : "link"}
      tabIndex={href ? undefined : 0}
      onClick={(e) => {
        // Fallback in case the effect hasn't run yet (e.g. very fast click).
        if (!href) {
          e.preventDefault();
          open();
        }
      }}
      onKeyDown={(e) => {
        if (!href && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          open();
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
