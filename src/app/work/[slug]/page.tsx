import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadyToChat from "@/components/ReadyToChat";
import SectionBreak from "@/components/SectionBreak";
import LeaveSiteButton from "@/components/work/LeaveSiteButton";
import { CASE_STUDIES, getCaseStudy } from "@/lib/caseStudies";
import { OG_IMAGE } from "@/lib/sharedMetadata";

// `output: export` needs every dynamic route enumerated at build time.
//
// Case studies with their own hand-built route under src/app/work/<slug>/ are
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
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      ...OG_IMAGE,
      title: `${study.name} — Patita Creative`,
      description: study.blurb,
      url: `/work/${study.slug}`,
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

            {/* Hero shot — same treatment as the card, top-anchored crop. */}
            <div className="group relative mx-auto mt-10 aspect-4/3 w-full max-w-prose overflow-hidden rounded-[1.25rem]">
              <Image
                src={study.swatch}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 65ch"
                className="object-cover"
              />
              {/* Same top-cropped window as the card — see CaseStudyCard. The
                  card lifts on scroll; here the equivalent runs on hover, which
                  is a pure CSS state, so this page stays a server component.
                  Bottom stays pinned, so the extra height raises the top edge
                  16px and the glow deepens to match. Both hover rules are
                  wrapped in `[@media(hover:hover)]` because Tailwind does not
                  gate `group-hover` on its own — without it the lift would fire
                  on touch and stick after a tap. The height change is also
                  `motion-safe` only: globals.css zeroes transition durations
                  under reduced-motion but can't stop the end state, which would
                  land as an instant jump. The glow isn't motion, so it stays. */}
              <div className="absolute inset-x-0 bottom-0 mx-auto h-[78%] w-[72%] overflow-hidden rounded-t-[0.4rem] border-2 border-b-0 border-pine shadow-[0_-4px_32px_rgba(255,255,255,0.38)] transition-[height,box-shadow] duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:h-[calc(78%+16px)] [@media(hover:hover)]:group-hover:shadow-[0_-10px_44px_rgba(255,255,255,0.6)]">
                <Image
                  src={study.screenshot}
                  alt={study.screenshotAlt}
                  width={1290}
                  height={2796}
                  sizes="(max-width: 768px) 100vw, 30rem"
                  preload
                  className="h-auto w-full"
                />
              </div>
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
              <Link href="/work" className="btn btn-outline">
                Back to All Work
              </Link>
            </div>
          </div>
        </section>

        <SectionBreak className="py-24" />
        <ReadyToChat />
      </main>
      <Footer />
    </>
  );
}
