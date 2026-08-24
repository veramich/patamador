import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionBreak from "@/components/SectionBreak";
import Intro from "@/components/about/Intro";
import { TechnicalSkills, PersonalSkills } from "@/components/about/Skills";
import ContactMethods from "@/components/about/ContactMethods";
import LatestProject from "@/components/LatestProject";
import { OG_IMAGE } from "@/lib/sharedMetadata";

const description =
  "Meet Patricia (Patita) — full-stack developer, product & graphic designer, and 1st-gen Chicana building low-cost websites for small businesses.";

export const metadata: Metadata = {
  title: "About Me",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    ...OG_IMAGE,
    title: "About Patita Creative",
    description,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Intro />
        <TechnicalSkills />
        <div className="container-page flex justify-center pb-4">
          <Link href="/work" className="btn btn-primary">
            View My Work
          </Link>
        </div>
        <SectionBreak className="py-8" />
        <PersonalSkills />
        <div className="container-page flex justify-center pb-4">
          <Link href="/about#contact" className="btn btn-primary">
            Let&rsquo;s Connect
          </Link>
        </div>
        <SectionBreak className="py-8" />
        <LatestProject />
        <SectionBreak className="py-8" />
        <ContactMethods />
      </main>
      <Footer />
    </>
  );
}
