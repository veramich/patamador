import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionBreak from "@/components/SectionBreak";
import LeaveSiteButton from "@/components/work/LeaveSiteButton";
import {
  BeforeAfter,
  Copy,
  Figure,
  ProcessStep,
  ProductCard,
  SectionTitle,
} from "@/components/work/CaseStudySection";
import { getCaseStudy } from "@/lib/caseStudies";
import { OG_IMAGE } from "@/lib/sharedMetadata";
import { SITE_NAME } from "@/lib/site";

const study = getCaseStudy("vendormaps")!;

const IMG = "/images/work/vendormaps";
const INSTAGRAM_URL = "https://www.instagram.com/vendormaps/";

export const metadata: Metadata = {
  title: study.name,
  description: study.blurb,
  alternates: { canonical: "/vendormaps" },
  openGraph: {
    ...OG_IMAGE,
    title: `${study.name} — ${SITE_NAME}`,
    description: study.blurb,
    url: "/vendormaps",
  },
};

export default function VendorMapsPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <div className="container-page pt-12 md:pt-16">
          <h1 className="text-center text-4xl leading-tight sm:text-5xl">
            VendorMaps
          </h1>

          {/* ---------------- Overview ---------------- */}
          <section className="mt-12">
            <SectionTitle>Overview</SectionTitle>

            <div className="mx-auto mt-8 flex max-w-[46rem] flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
              <div className="w-full max-w-[15rem] shrink-0 md:max-w-[18rem]">
                <Figure
                  src={`${IMG}/overview-phone.png`}
                  alt="The VendorMaps app open to the map view, showing colored pins for street vendors, food trucks, and home-based businesses across South Los Angeles."
                  width={738}
                  height={1479}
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
                    A community-based directory of non-brick-and-mortar
                    businesses.
                  </dd>
                </div>
                <div>
                  <dt className="text-lg font-semibold">The Goal</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    To provide higher visibility to small businesses through
                    this platform.
                  </dd>
                </div>
                <div>
                  <dt className="text-lg font-semibold">My Roles</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed">
                    Sole Creator: Concept, UX Design, Development, User Testing,
                    Content Creation, Partnerships, and Marketing.
                  </dd>
                </div>

                <div className="pt-2">
                  {study.website ? (
                    <LeaveSiteButton
                      href={study.website}
                      siteName={study.name}
                    />
                  ) : null}
                </div>
              </dl>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- Backstory ---------------- */}
          <section>
            <SectionTitle>Backstory</SectionTitle>

            <div className="mx-auto mt-8 max-w-[34rem]">
              <Figure
                src={`${IMG}/backstory-vendor.jpg`}
                alt="A street vendor's stand under a rainbow umbrella on a Los Angeles sidewalk, with customers gathered around it."
                width={1230}
                height={711}
                sizes="(max-width: 768px) 100vw, 34rem"
              />
            </div>

            <div className="mt-8 space-y-5">
              <Copy>
                Growing up in South Central, I was fortunate to be surrounded by
                delicious street food. LA street food is what makes my city so
                unique. I noticed that the main thing separating vendors from more 
                established businesses is their digital presence.
              </Copy>
              <Copy>
                As a freelance graphic designer working with small businesses, I
                noticed that street vendors and home-based businesses do want to
                be on social media and review platforms but do not have the
                means to. In an age where users put more trust on businesses with
                a high following and review count, this is something that
                negatively impacts a business.
              </Copy>
              <Copy>
                I decided to create a community platform so any user, whether
                they are a business owner or a customer, can add
                non-brick-and-mortar businesses to a digital map. This map shows
                only the closest street intersection, not the exact address,
                unless a verified owner chooses to add one.
              </Copy>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Problem ---------------- */}
          <section>
            <SectionTitle>The Problem</SectionTitle>

            <Copy className="mt-8 text-center">
              These small businesses are not on popular platforms like Google
              Maps or Yelp for several reasons.
            </Copy>

            <ul className="mx-auto mt-6 max-w-[42rem] list-disc space-y-2 pl-6 text-[0.95rem] leading-relaxed marker:text-pine">
              <li>Street vendors do not have a physical address</li>
              <li>
                Home-based businesses do not want to make their address public
              </li>
              <li>
                Most business owners do not have the time or digital literacy to set
                up an online business profile
              </li>
            </ul>

            <div className="mx-auto mt-10 max-w-[38rem]">
              <Figure
                src={`${IMG}/problem-survey.png`}
                alt="Donut chart of survey responses on what stops people from buying from street vendors: 31% haven't heard reviews about the vendor, 24.1% are not familiar with the vendor or products, 17.2% don't carry cash, 13.8% find it easier to order online, and 13.8% chose something else."
                width={975}
                height={564}
                sizes="(max-width: 768px) 100vw, 38rem"
                bare
              />
            </div>

            <Copy className="mt-8">Unfortunately&hellip;</Copy>
            <Copy className="mt-4">
              In a survey I conducted in January 2026 with Los Angeles residents, 
              when asked what has stopped them from buying from a street vendor, 
              most said they don't buy from vendors they haven't heard any reviews about.
            </Copy>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Solution ---------------- */}
          <section>
            <SectionTitle>The Solution</SectionTitle>

            <div className="mx-auto mt-8 max-w-[38rem]">
              <Figure
                src={`${IMG}/solution-survey.png`}
                alt="Donut chart of survey responses on what would encourage people to buy from vendors: 27.3% a map with vendors in the area, 25.5% written reviews of the vendor, 23.6% checking their Instagram page, and 21.8% pictures of the stand and products."
                width={975}
                height={564}
                sizes="(max-width: 768px) 100vw, 38rem"
                bare
              />
            </div>

            <Copy className="mt-8">
              Within the same survey, users said the following would encourage 
              them to buy from vendors they aren't familiar with:
            </Copy>

            <ul className="mx-auto mt-5 max-w-[42rem] list-disc space-y-2 pl-6 text-[0.95rem] leading-relaxed marker:text-pine">
              <li>A map with vendors in the area</li>
              <li>Reading reviews of the vendor</li>
              <li>Seeing pictures of the stand and products</li>
              <li>Checking out their Instagram page</li>
            </ul>

            <Copy className="mt-8">And so...</Copy>
            <Copy className="mt-4">
              With the information I collected from the survey I decided to
              create VendorMaps.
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
                    src={`${IMG}/process-user-flow.png`}
                    alt="A hand-drawn user flow diagram branching through the questions in the add-a-business form."
                    width={429}
                    height={513}
                    sizes="(max-width: 768px) 18rem, 20rem"
                  />
                }
              >
                Figure out the user flow, specifically the "add a
                business" form since it's the most extensive flow.
              </ProcessStep>

              <ProcessStep
                step={2}
                reverse
                image={
                  <Figure
                    src={`${IMG}/process-first-iteration.png`}
                    alt="The first build of VendorMaps on a phone — a dark themed list of six businesses with search fields and Details buttons."
                    width={495}
                    height={990}
                    sizes="(max-width: 768px) 18rem, 20rem"
                    bare
                  />
                }
              >
                Create a very rough iteration of the map. This was mostly to get
                the idea together for user testing.
              </ProcessStep>

              <ProcessStep
                step={3}
                image={
                  <Figure
                    src={`${IMG}/process-user-testing.jpg`}
                    alt="A user testing session — six people seated around a conference table on their phones, with the VendorMaps site shown on a wall-mounted screen."
                    width={483}
                    height={447}
                    sizes="(max-width: 768px) 18rem, 20rem"
                  />
                }
              >
                Pizza, refreshments, and user testing! The users were business
                owners and community members in the 24-35 age group. And
                boy, did these users have so much feedback. Basically, great
                idea, not so great execution.
              </ProcessStep>

              <ProcessStep
                step={4}
                reverse
                wideImage
                image={
                  <BeforeAfter
                    before={`${IMG}/process-before.png`}
                    beforeAlt="Before — the original dark listing screen, with cramped business cards and a bottom tab bar."
                    after={`${IMG}/process-after.png`}
                    afterAlt="After — the redesigned light directory, with larger photo cards, filter chips, and a clearer tab bar."
                  />
                }
              >
                Updates, in the user flow and the user interface based on user
                feedback.
              </ProcessStep>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Product ---------------- */}
          <section>
            <SectionTitle>The Product</SectionTitle>

            <div className="mx-auto mt-10 grid max-w-[64rem] gap-8 md:grid-cols-2 md:gap-10">
              <ProductCard
                title="Map View"
                src={`${IMG}/product-map-view.png`}
                alt="The VendorMaps map view with category-colored pins across Los Angeles and a preview card for Susies Ricos Tamales."
              >
                The Map View has markers of businesses' closest
                intersections. Users can search based on keywords, filters, and geolocation. 
                The chips under the search bar work as both a legend and a filter.
              </ProductCard>

              <ProductCard
                title="Directory"
                src={`${IMG}/product-directory.png`}
                alt="The VendorMaps directory — a scrolling grid of business cards with photos, cross streets, and price ranges."
              >
                The directory is a list view of all the businesses, including
                those not listed on the map. It has the same chips as the map view. 
                Users can toggle between the businesses
                and events sections of the directory. Each card links the
                business's individual page.
              </ProductCard>

              <ProductCard
                title="Business Page"
                src={`${IMG}/product-business-page.png`}
                alt="A VendorMaps business page for Susies Ricos Tamales, showing a photo of the stand, rating, cross-street location, description, and hours."
              >
                The business's individual page has the same information as
                the directory. It also has an about section, reviews section,
                and an hours section. Signed-in users are able to save the
                businesses, write reviews, and submit a request to claim or edit
                the business.
              </ProductCard>

              <ProductCard
                title="Add A Business"
                src={`${IMG}/product-add-business.png`}
                alt="The VendorMaps add-a-business form asking whose business is being added, with options for your own business or someone else's."
              >
                Available to all users, this seven-step form allows users to add a
                business to the directory. Since this is a community-based
                website, anyone in the community can submit a form, whether they
                are the owner or not. Once the user completes the form, it is
                sent to the admin page for review. If approved, the business is
                added to the directory.
              </ProductCard>
            </div>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- The Marketing ---------------- */}
          <section>
            <SectionTitle>The Marketing</SectionTitle>

            <div className="mx-auto mt-8 max-w-[34rem]">
              <Figure
                src={`${IMG}/marketing-news.jpg`}
                alt="VendorMaps featured on ABC7 Eyewitness News, with the chyron “App to host local street vendors & resources.”"
                width={912}
                height={612}
                sizes="(max-width: 768px) 100vw, 34rem"
              />
            </div>

            <Copy className="mt-8 text-center">
              I am currently in the marketing phase. VendorMaps was featured on ABC7 Eyewitness News 
              in June, 2026. I am collaborating with
              other business owners on projects that will help promote the
              website. I am also running the content creation for the{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-rust"
              >
                Instagram page
              </a>{" "}
              to gain more traction.
            </Copy>
          </section>

          <SectionBreak className="py-16 md:py-20" />

          {/* ---------------- Next Steps ---------------- */}
          <section>
            <SectionTitle>Next Steps</SectionTitle>

            <Copy className="mt-6 text-center">
              Once this gets user tested outside of the Los Angeles area, 
              I will develop this into an app that will be
              available in the Apple Store and Google Play.
            </Copy>
          </section>

          {/* ---------------- Try it Out ---------------- */}
          <section className="mt-16 mb-24">
            <SectionTitle>Try it Out</SectionTitle>

            <Copy className="mt-6 text-center">
              There are more features to this website. Try it out for yourself.
            </Copy>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {study.website ? (
                <LeaveSiteButton href={study.website} siteName={study.name} />
              ) : null}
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
