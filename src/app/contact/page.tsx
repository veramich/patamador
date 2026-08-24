import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmailLink from "@/components/EmailLink";
import BookACallWidget from "@/components/BookACallWidget";
import { OG_IMAGE } from "@/lib/sharedMetadata";

const description =
  "Reach Patita Creative on Instagram, TikTok, or by email to talk about a website or branding project for your small business.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...OG_IMAGE,
    title: "Contact Patita Creative",
    description,
    url: "/contact",
  },
};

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

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <section className="py-16 md:py-20">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl md:text-5xl">Get in Touch</h1>
              <p className="mx-auto mt-4 max-w-md leading-relaxed">
                Have a project in mind or just want to say hi? Reach out however
                works best for you.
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

            {/* Or Book a Call — Calendly inline widget */}
            <div className="mx-auto mt-14 max-w-3xl">
              <h2 className="text-center text-3xl md:text-4xl">Or</h2>
              <div className="mt-8">
                <BookACallWidget />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ContactIcon({ src }: { src: string }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-200">
      <Image src={src} alt="" width={32} height={32} className="h-8 w-8" />
    </span>
  );
}
