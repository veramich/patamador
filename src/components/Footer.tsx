"use client";

import Link from "next/link";
import ContactIcons from "./ContactIcons";
import { SITE_NAME, ROLE } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="site-footer" className="bg-pine-700 text-cream">
      <div className="container-page grid grid-cols-1 items-center gap-6 py-7 text-center sm:grid-cols-3 sm:text-left">
        {/* Spacer (keeps brand centered on desktop) */}
        <div className="hidden sm:block" />

        {/* Brand — centered */}
        <div className="flex items-center justify-center gap-2.5">
          <Link
            href="/"
            aria-label={`${SITE_NAME} — home`}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="leading-tight"
          >
            <span className="block font-serif text-xl text-gold">
              {SITE_NAME}
            </span>
            <span className="block text-[0.65rem] uppercase tracking-wide text-cream/70">
              {ROLE}
            </span>
          </Link>
        </div>

        {/* Contact — right */}
        <ContactIcons className="justify-center sm:justify-end" />
      </div>
    </footer>
  );
}
