"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactIcons from "./ContactIcons";
import { SITE_NAME, ROLE } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/patricia_amador_resume.pdf", label: "Resume", external: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-pine-700 text-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-pine"
      >
        Skip to content
      </a>

      <nav
        className="container-page flex items-center justify-between py-3"
        aria-label="Primary"
      >
        <Brand />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => {
            const className =
              "text-[0.95rem] text-cream/90 transition-colors hover:text-gold";
            return (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className={className}>
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            <ContactIcons className="gap-6" />
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="-mr-1.5 inline-flex h-11 w-11 items-center justify-center rounded-lg text-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-cream/15 bg-pine-700 md:hidden"
        >
          <ul className="container-page flex flex-col gap-1 py-3">
            {NAV_LINKS.map((link) => {
              const className =
                "block rounded-xl px-3 py-3 text-lg text-cream hover:bg-cream/10";
              return (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className={className}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={className}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              );
            })}
            <li className="px-3 py-3">
              <ContactIcons />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label={`${SITE_NAME} — home`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Image
        src="/assets/PA-logo.png"
        alt=""
        width={900}
        height={900}
        className="h-11 w-auto sm:hidden"
        priority
      />
      <span className="hidden leading-tight sm:block">
        <span className="block font-serif text-lg text-gold">{SITE_NAME}</span>
        <span className="block text-[0.65rem] uppercase tracking-wide text-cream/70">
          {ROLE}
        </span>
      </span>
    </Link>
  );
}

function MenuIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
