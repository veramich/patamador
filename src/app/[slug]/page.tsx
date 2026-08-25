import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetInTouch from "@/components/GetInTouch";
import SectionBreak from "@/components/SectionBreak";
import LeaveSiteButton from "@/components/work/LeaveSiteButton";
import { CASE_STUDIES, getCaseStudy } from "@/lib/caseStudies";
import { OG_IMAGE } from "@/lib/sharedMetadata";
import { SITE_NAME } from "@/lib/site";

// `output: export` needs every dynamic route enumerated at build time.
//
// Case studies with their own hand-built route under src/app/<slug>/ are
// skipped here. Next would otherwise prerender both this template and the
// static page to the same file, and which one survives the export comes down
// to write order. Listing the exception keeps that deterministic.
const HAS_OWN_PAGE = new Set(["vendormaps", "big-decisions"]);

export function generateStaticParams() {
  return CASE_STUDIES.filter((study) => !HAS_OWN_PAGE.has(study.slug)).map(
    (study) => ({ slug: study.slug })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.name,
    description: study.blurb,
    alternates: { canonical: `/${study.slug}` },
    openGraph: {
      ...OG_IMAGE,
      title: `${study.name} — ${SITE_NAME}`,
      description: study.blurb,
      url: `/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <section className="pt-12 md:pt-16">
          <div className="container-page">
            <h1 className="text-center text-4xl leading-tight sm:text-5xl">
              {study.name}
            </h1>

            {/* Hero shot — the prototype on its own, no swatch behind it. */}
            <div className="mx-auto mt-10 w-[14rem] sm:w-[18rem]">
              <Image
                src={study.screenshot}
                alt={study.screenshotAlt}
                width={study.screenshotWidth}
                height={study.screenshotHeight}
                sizes="(max-width: 640px) 14rem, 18rem"
                preload
                className="h-auto w-full"
              />
            </div>

            <p className="mx-auto mt-10 max-w-prose text-center leading-relaxed">
              {study.blurb}
            </p>

            {study.comingSoon ? (
              <p className="mx-auto mt-8 max-w-prose text-center text-lg font-medium text-pine">
                Full case study coming soon! I'll explain how I designed and developed this site!
              </p>
            ) : null}

            {/* TODO: replace with the full write-up — problem, process, outcome. */}

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {study.website ? (
                <LeaveSiteButton href={study.website} siteName={study.name} />
              ) : null}
              <Link href="/" className="btn btn-outline">
                Back to All Work
              </Link>
            </div>
          </div>
        </section>

        <SectionBreak className="py-24" />
        <GetInTouch />
      </main>
      <Footer />
    </>
  );
}
