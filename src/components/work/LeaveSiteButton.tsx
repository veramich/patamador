"use client";

import { useEffect, useState } from "react";
import { SITE_NAME } from "@/lib/site";

/**
 * "View the Website" button for a case study. External sites open in a new tab,
 * but first we warn the visitor that they're about to leave this site and
 * let them confirm. The modal matches the confirmation dialog used by
 * GetStartedButton.
 */
export default function LeaveSiteButton({
  href,
  siteName,
  label = "View the Website",
}: {
  href: string;
  siteName: string;
  /** Button text. Defaults to the website wording; prototypes override it. */
  label?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Host shown in the warning, e.g. "sclaclips.com" — friendlier than the full
  // URL. Only the hostname: a Figma prototype link carries a long query string
  // that would otherwise swamp the sentence it sits in.
  const host = href
    .replace(/^https?:\/\//, "")
    .replace(/[/?#].*$/, "");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn btn-primary"
      >
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-pine/50 p-4 py-10 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Leaving ${SITE_NAME} for ${siteName}`}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-[1.5rem] border border-pine/25 bg-cream px-6 py-10 text-center md:px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-5 top-4 text-2xl leading-none"
            >
              &times;
            </button>

            <h3 className="text-2xl">You&rsquo;re about to leave</h3>
            <p className="mx-auto mt-4 max-w-sm leading-relaxed">
              This link opens <strong>{host}</strong> in a new tab, taking you
              off of this site.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
              >
                Continue to {siteName}
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-outline"
              >
                Stay Here
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
