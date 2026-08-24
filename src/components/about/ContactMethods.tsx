import Image from "next/image";
import EmailLink from "@/components/EmailLink";
import { EMAIL_ARIA_LABEL } from "@/lib/site";

export default function ContactMethods() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl">Let's Connect</h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed">
            Reach out however works best for you, I'd love to hear from
            you.
          </p>
        </div>

        {/* Email is the only contact method, so the card is centered and
            capped rather than sitting in a multi-column grid. */}
        <div className="mx-auto mt-10 max-w-sm">
          {/* Obfuscated so scrapers can't harvest the address */}
          <EmailLink
            aria-label={EMAIL_ARIA_LABEL}
            className="flex flex-col items-center rounded-card border border-pine/25 bg-cream px-6 py-8 text-center transition-transform hover:-translate-y-1"
          >
            <ContactIcon src="/icons/icons8-email-48.png" />
            <span className="mt-4 text-xl">Email</span>
            <span className="mt-1 text-sm text-pine/70">
              amador.patricia&#8203;@hotmail&#8203;.com
            </span>
          </EmailLink>
        </div>
      </div>
    </section>
  );
}

function ContactIcon({ src }: { src: string }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-200">
      <Image src={src} alt="" width={32} height={32} className="h-8 w-8" />
    </span>
  );
}
