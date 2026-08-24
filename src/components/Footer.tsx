import Image from "next/image";
import EmailLink from "./EmailLink";

const SOCIALS = [
  { href: "https://www.tiktok.com/@patitacreative", label: "TikTok", src: "/icons/icons8-tiktok-240.png" },
  { href: "https://www.instagram.com/patitacreative/", label: "Instagram", src: "/icons/icons8-instagram-240.png" },
];

const EMAIL_ICON = { label: "Email", src: "/icons/icons8-email-48.png" };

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
              Patita Creative
            </span>
            <span className="block text-[0.65rem] uppercase tracking-wide text-cream/70">
              Web &amp; Brand Design Services
            </span>
          </span>
        </div>

        {/* Socials — right */}
        <ul className="flex items-center justify-center gap-4 sm:justify-end">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="block transition-transform hover:-translate-y-0.5"
              >
                <Image
                  src={s.src}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
              </a>
            </li>
          ))}
          {/* Email — obfuscated so scrapers can't harvest the address from HTML */}
          <li>
            <EmailLink
              aria-label={EMAIL_ICON.label}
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
