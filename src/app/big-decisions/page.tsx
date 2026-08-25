import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionBreak from "@/components/SectionBreak";
import LeaveSiteButton from "@/components/work/LeaveSiteButton";
import {
  Copy,
  Figure,
  ProcessStep,
  ProductCard,
  SectionTitle,
} from "@/components/work/CaseStudySection";
import { getCaseStudy } from "@/lib/caseStudies";
import { OG_IMAGE } from "@/lib/sharedMetadata";
import { SITE_NAME } from "@/lib/site";

const study = getCaseStudy("big-decisions")!;

const IMG = "/images/work/big-decisions";

/**
 * Big Decisions never shipped, so there is no live site — the only thing to
 * link out to is the Figma prototype. It lives here rather than in
 * `study.website` because that field feeds the "View the Website" button on the
 * generic case-study template, and this is a prototype, not a site.
 */
const PROTOTYPE_URL =
  "https://www.figma.com/proto/nK4GV0BEsFqXCnEPdQtCEN/BigDecisionsApp?node-id=226-26201&p=f&viewport=3950%2C1601%2C0.39&t=GGTaAVhjgTjM5fDb-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=226%3A26201&page-id=212%3A18147";

export const metadata: Metadata = {
  title: study.name,
  description: study.blurb,
  alternates: { canonical: "/big-decisions" },
  openGraph: {
    ...OG_IMAGE,
    title: `${study.name} — ${SITE_NAME}`,
    description: study.blurb,
    url: "/big-decisions",
  },
};

export default function BigDecisionsPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <div className="container-page pt-12 md:pt-16">
          <h1 className="text-center text-4xl leading-tight sm:text-5xl">
            Big Decisions
          </h1>

          {/* ---------------- Overview ---------------- */}
          <section className="mt-12">
            <SectionTitle>Overview</SectionTitle>

            <div className="mx-auto mt-8 flex max-w-[46rem] flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
              <div className="w-full max-w-[15rem] shrink-0 md:max-w-[18rem]">
                <Figure
                  src={`${IMG}/overview-phone.png`}
                  alt="The Big Decisions app open to a decision screen, listing the options a user has entered for the question “What should I do after I graduate?”"
                  width={600}
                  height={1080}
                  sizes="(max-width: 768px) 15rem, 18rem"
                  preload
                  bare
                />
              </div>

              {/* Definition-list markup: these are label/value pairs, not
                  headings with body copy under them. */}
              <dl className="w-full space-y-6 text-center md:flex-1 md:text-left">
                <div>
                  <dt className="text-lg font-semibold">The Product</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    An app that provides insights to help users make a decision.
                  </dd>
                </div>
                <div>
                  <dt className="text-lg font-semibold">The Goal</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    To design and develop an iOS app that will help with
                    decision-making skills.
                  </dd>
                </div>
                <div>
                  <dt className="text-lg font-semibold">My Roles</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    Product Designer, User Researcher.
                  </dd>
                </div>
                <div>
                  <dt className="text-lg font-semibold">Communication Tools</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    Slack, Trello, Zoom, Miro.
                  </dd>
                </div>

                <div className="pt-2">
                  <LeaveSiteButton
                    href={PROTOTYPE_URL}
                    siteName="the Big Decisions prototype"
                    label="Try the Prototype"
                  />
                </div>
              </dl>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Backstory ---------------- */}
          <section>
            <SectionTitle>The Backstory</SectionTitle>

            <div className="mx-auto mt-8 max-w-[34rem]">
              <Figure
                src={`${IMG}/backstory-team.png`}
                alt="A world map with the two teammates pinned to where they worked from — Patricia Amador, UX Designer, in the United States, and Sergey Postnov, Software Engineer, in Russia."
                width={1080}
                height={600}
                sizes="(max-width: 768px) 100vw, 34rem"
              />
            </div>

            <div className="mt-8 space-y-5">
              <Copy>
                This project started with two online friends figuring out their
                next career move and other decisions from their personal lives.
                We were in different countries and communicated mainly through Slack 
                and Zoom.
              </Copy>
              <Copy>
                The idea of building a quirky app that can help with
                decision-making was a fun idea to try out. Although it didn't
                make it to launch, it did help with both our technical and
                personal skills.
              </Copy>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Problem ---------------- */}
          <section>
            <SectionTitle>The Problem</SectionTitle>

            <Copy className="mt-8 text-center">
              People often overthink when making a life decision, big or small.
              When there are multiple options to choose from, a pros and cons
              list will not suffice.
            </Copy>

            <div className="mx-auto mt-10 max-w-[38rem]">
              <Figure
                src={`${IMG}/problem-survey.png`}
                alt="Pie chart of 21 survey responses to “How often do you find yourself making a big decision?” — 42.9% twice a year, 33.3% once a year, 19% every month, and the rest roughly four times a year."
                width={1080}
                height={1080}
                sizes="(max-width: 768px) 100vw, 38rem"
                bare
              />
            </div>

            <Copy className="mt-8">
              I surveyed 21 participants between 18 and 40 years old. Most make
              a big decision at least once or twice a year, and they shared
              strong similarities in how they approach those decisions.
            </Copy>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Solution ---------------- */}
          <section>
            <SectionTitle>The Solution</SectionTitle>

            <div className="mx-auto mt-8 max-w-[20rem]">
              <Figure
                src={`${IMG}/solution-phone.png`}
                alt="The Big Decisions goals and values screen, where a user ranks what matters most to them before weighing their options."
                width={600}
                height={1080}
                sizes="(max-width: 768px) 100vw, 20rem"
                bare
              />
            </div>

            <Copy className="mt-8">
              Create a fun decision-making app that walks users through
              decision-making processes and gives research-driven insights along
              the way. Users will be able to make logical decisions based on
              statistics provided by their own inputs.
            </Copy>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Process ---------------- */}
          <section>
            <SectionTitle>The Process</SectionTitle>

            <div className="mt-10 space-y-12 md:space-y-16">
              <ProcessStep
                step={1}
                image={
                  <Figure
                    src={`${IMG}/process-step-1.png`}
                    alt="Two low-fidelity wireframe screens — an Options screen listing possible choices, and a Results screen naming the winning option."
                    width={600}
                    height={600}
                    sizes="(max-width: 768px) 18rem, 20rem"
                    bare
                  />
                }
              >
                Create a low-fidelity prototype of the overall flow of the
                design to discuss with teammates.
              </ProcessStep>

              <ProcessStep
                step={2}
                reverse
                image={
                  <Figure
                    src={`${IMG}/process-step-2.png`}
                    alt="Two high-fidelity variants of the Decisions screen side by side, identical apart from the mascot — blue on the left, orange on the right."
                    width={1080}
                    height={1080}
                    sizes="(max-width: 768px) 18rem, 20rem"
                    bare
                  />
                }
              >
                Create 2 different high-fidelity prototypes with two different
                aesthetics to see which design gets more positive feedback.
              </ProcessStep>

              <ProcessStep
                step={3}
                image={
                  <Figure
                    src={`${IMG}/process-step-3.png`}
                    alt="A Miro board sorting user-testing feedback into Design and Flow columns on sticky notes — positives in orange, requests in teal."
                    width={1080}
                    height={1080}
                    sizes="(max-width: 768px) 18rem, 20rem"
                    bare
                  />
                }
              >
                Moderated A/B testing via Zoom call to determine if users can
                complete the main user flow and which design most people prefer.
              </ProcessStep>

              <ProcessStep
                step={4}
                reverse
                wideImage
                image={
                  <Figure
                    src={`${IMG}/process-before-after.png`}
                    alt="The first two steps of the original flow shown beside the revised screen that merges them into one."
                    width={1080}
                    height={600}
                    sizes="(max-width: 768px) 100vw, 24rem"
                    bare
                  />
                }
              >
                Updates, in the user flow and the user interface based on user
                feedback. In this example, we merged the first 2 steps together
                for more intuitive design.
              </ProcessStep>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Product ---------------- */}
          <section>
            <SectionTitle>The Product</SectionTitle>

            <div className="mx-auto mt-10 grid max-w-[64rem] gap-8 md:grid-cols-2 md:gap-10">
              <ProductCard
                title="Options"
                src={`${IMG}/product-options.png`}
                alt="The Big Decisions options screen, listing the choices a user has added for their decision."
                width={600}
                height={1080}
              >
                Users name a decisions and list their options. Every screen has
                a helpful hints using examples they can read more about.
              </ProductCard>

              <ProductCard
                title="Affects"
                src={`${IMG}/product-affects.png`}
                alt="The Big Decisions affects screen, asking how each option would affect different aspects of the user's life."
                width={600}
                height={1080}
              >
                Users will answer several questions, such as how each option
                affects different aspects of their lives.
              </ProductCard>

              <ProductCard
                title="Results"
                src={`${IMG}/product-results.png`}
                alt="The Big Decisions results screen, showing a bar chart ranking each option by score."
                width={600}
                height={1080}
              >
                The results page gives users a visual representation of the
                statistical evaluation of each option. The users can then make a
                decision based on the results.
              </ProductCard>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- Next Steps ---------------- */}
          <section>
            <SectionTitle>Next Steps</SectionTitle>

            <Copy className="mt-6 text-center">
              Once this gets user tested with a wider audience, I will develop
              this into an app that will be available in the Apple Store and
              Google Play.
            </Copy>
          </section>

          {/* ---------------- Try it Out ---------------- */}
          <section className="mt-16 mb-24">
            <SectionTitle>Try it Out</SectionTitle>

            <Copy className="mt-6 text-center">
              There are more features to this app. Try it out for yourself by
              clicking the button below.
            </Copy>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LeaveSiteButton
                href={PROTOTYPE_URL}
                siteName="the Big Decisions prototype"
                label="View the Prototype"
              />
              <Link href="/" className="btn btn-outline">
                View Other Work
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
