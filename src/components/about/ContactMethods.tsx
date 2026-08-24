import Image from "next/image";
import EmailLink from "@/components/EmailLink";

const SOCIALS = [
  {
    href: "https://www.instagram.com/patitacreative/",
    label: "Instagram",
    handle: "@patitacreative",
    src: "/icons/icons8-instagram-240.png",
  },
  {
    href: "https://www.tiktok.com/@patitacreative",
    label: "TikTok",
    handle: "@patitacreative",
    src: "/icons/icons8-tiktok-240.png",
  },
];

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

        <ul className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
          {/* Email — obfuscated so scrapers can't harvest the address */}
          <li>
            <EmailLink
              aria-label="Email hello at patitacreative dot com"
              className="flex h-full flex-col items-center rounded-card border border-pine/25 bg-cream px-6 py-8 text-center transition-transform hover:-translate-y-1"
            >
              <ContactIcon src="/icons/icons8-email-48.png" />
              <span className="mt-4 text-xl">Email</span>
              <span className="mt-1 text-sm text-pine/70">
                hello&#8203;@patitacreative&#8203;.com
              </span>
            </EmailLink>
          </li>

          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} — ${s.handle}`}
                className="flex h-full flex-col items-center rounded-card border border-pine/25 bg-cream px-6 py-8 text-center transition-transform hover:-translate-y-1"
              >
                <ContactIcon src={s.src} />
                <span className="mt-4 text-xl">{s.label}</span>
                <span className="mt-1 text-sm text-pine/70">{s.handle}</span>
              </a>
            </li>
          ))}
        </ul>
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
