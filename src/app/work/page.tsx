import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/work/CaseStudyCard";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { OG_IMAGE } from "@/lib/sharedMetadata";

const INSTAGRAM_URL = "https://www.instagram.com/patitacreative/";

const description =
  "Case studies from Patita Creative — VendorMaps, South Central Clips, Juan Amador, and Big Decisions. Websites, apps, and brand work built for small businesses and community projects.";

export const metadata: Metadata = {
  title: "My Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    ...OG_IMAGE,
    title: "My Work — Patita Creative",
    description,
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <section className="pt-12 md:pt-16">
          <div className="container-page">
            <h1 className="text-center text-4xl leading-tight sm:text-5xl">
              My Work
              <br />
              <em className="text-2xl sm:text-3xl">a.k.a.</em>
              <br />
              <span className="subheader text-4xl sm:text-5xl">Case Studies</span>
            </h1>

            {/* Single column on every breakpoint — mobile-style stack — but
                the cards widen and center on desktop. */}
            <div className="mx-auto mt-12 flex max-w-2xl flex-col gap-10 md:gap-20">
              {CASE_STUDIES.map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>

            {/* Want to See More? */}
            <div className="mt-10 mb-24 rounded-[1.5rem] bg-cream-200/60 px-6 py-10 text-center">
              <h2 className="text-2xl">Want to See More?</h2>
              <p className="mx-auto mt-3 max-w-prose text-[0.95rem] leading-relaxed">
                I have smaller projects I&rsquo;ve worked on that can be viewed
                on my Instagram page.
              </p>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Patita Creative on Instagram"
                className="mt-6 inline-block transition-transform hover:-translate-y-0.5"
              >
                <Image
                  src="/icons/icons8-instagram-240.png"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
              </a>

              <div className="mt-6">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full max-w-[18rem]"
                >
                  View Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
