import Image from "next/image";
import EmailLink from "./EmailLink";
import { EMAIL_ARIA_LABEL, LINKEDIN_URL } from "@/lib/site";

/**
 * Email + LinkedIn icons. Replaces the standalone /contact page — contact is
 * now reachable from the header, footer, and the Let's Work Together section.
 */
export default function ContactIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      <li>
        {/* Obfuscated so scrapers can't harvest the address */}
        <EmailLink
          aria-label={EMAIL_ARIA_LABEL}
          className="block transition-transform hover:-translate-y-0.5"
        >
          {/*
            The email glyph fills 40/48px of its canvas vs LinkedIn's 36/48, so
            an equal box renders it ~11% wider. Scale by 36/40 to match.
          */}
          <Image
            src="/icons/icons8-email-48.png"
            alt=""
            width={32}
            height={32}
            className="h-[1.35rem] w-[1.35rem]"
          />
        </EmailLink>
      </li>
      <li>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="block transition-transform hover:-translate-y-0.5"
        >
          <Image
            src="/icons/icons8-linkedin-50.png"
            alt=""
            width={32}
            height={32}
            className="h-6 w-6"
          />
        </a>
      </li>
    </ul>
  );
}
