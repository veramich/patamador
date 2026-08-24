import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmailLink from "@/components/EmailLink";
import { OG_IMAGE } from "@/lib/sharedMetadata";
import { SITE_NAME, EMAIL_ARIA_LABEL } from "@/lib/site";

const description =
  "Get in touch with Patricia Amador about a website, product design, or development project.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...OG_IMAGE,
    title: `Contact ${SITE_NAME}`,
    description,
    url: "/contact",
  },
};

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

            {/* Email is the only contact method, so the card is centered and
                capped rather than sitting in the multi-column grid the
                business site used for email + socials. */}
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
