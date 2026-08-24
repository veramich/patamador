import Image from "next/image";
import EmailLink from "./EmailLink";
import { SITE_NAME, ROLE, EMAIL_ARIA_LABEL } from "@/lib/site";

const EMAIL_ICON = { src: "/icons/icons8-email-48.png" };

export default function Footer() {
  return (
    <footer className="bg-pine-700 text-cream">
      <div className="container-page grid grid-cols-1 items-center gap-6 py-7 sm:grid-cols-3">
        {/* Spacer (keeps brand centered on desktop) */}
        <div className="hidden sm:block" />

        {/* Brand — centered */}
        <div className="flex items-center justify-center gap-2.5">
          <Image
            src="/icons/Icon.svg"
            alt=""
            width={34}
            height={30}
            className="h-8 w-auto"
          />
          <span className="leading-tight">
            <span className="block font-serif text-xl text-gold">
              {SITE_NAME}
            </span>
            <span className="block text-[0.65rem] uppercase tracking-wide text-cream/70">
              {ROLE}
            </span>
          </span>
        </div>

        {/* Email — right. The only contact link now that socials are gone;
            obfuscated so scrapers can't harvest the address from HTML. */}
        <ul className="flex items-center justify-center gap-4 sm:justify-end">
          <li>
            <EmailLink
              aria-label={EMAIL_ARIA_LABEL}
              className="block transition-transform hover:-translate-y-0.5"
            >
              <Image
                src={EMAIL_ICON.src}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8"
              />
            </EmailLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
