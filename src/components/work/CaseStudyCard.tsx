import Image from "next/image";
import Link from "next/link";

export type CaseStudy = {
  slug: string;
  name: string;
  blurb: string;
  /** Prototype screenshot shown beside the description. */
  screenshot: string;
  /** Intrinsic pixel size of `screenshot`. Rendered `h-auto w-full`, so these
   *  only reserve layout space at the right aspect ratio — they must match the
   *  real file. */
  screenshotWidth: number;
  screenshotHeight: number;
  /** Describes the screenshot for screen readers. */
  screenshotAlt: string;
  /** What I did on the project, shown under the blurb as "My Roles". */
  roles: string;
  /** When set, the case study is still being written — show "Coming soon". */
  comingSoon?: boolean;
  /** Live URL of the finished website, if there is one to link out to. */
  website?: string;
};

/**
 * One case study, laid out as an image/text pair. `flipped` swaps which side
 * the image sits on so a stacked list of cards zig-zags down the page (the
 * Z pattern). On mobile everything collapses to a single column with the
 * image first, regardless of `flipped`.
 */
export default function CaseStudyCard({
  study,
  flipped = false,
}: {
  study: CaseStudy;
  flipped?: boolean;
}) {
  // The ENTIRE card is the link. There are no other interactive elements inside,
  // so a single wrapping <Link> is valid and makes the whole surface clickable
  // with no overlay tricks. The card's shadow is the only hover response.
  return (
    <Link
      href={`/${study.slug}`}
      className="block rounded-[1.5rem] bg-cream-200/60 px-6 py-10 transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 md:px-10"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
        <div
          className={`w-[12rem] shrink-0 md:w-[16rem] ${
            flipped ? "md:order-2" : ""
          }`}
        >
          <Image
            src={study.screenshot}
            alt={study.screenshotAlt}
            width={study.screenshotWidth}
            height={study.screenshotHeight}
            sizes="(max-width: 768px) 12rem, 16rem"
            className="h-auto w-full"
          />
        </div>

        <div
          className={`min-w-0 flex-1 text-center md:text-left ${
            flipped ? "md:order-1" : ""
          }`}
        >
          <h3 className="text-2xl">{study.name}</h3>

          {/* Roles read as a caption on the title — subdued so they sit between
              the title and the blurb without competing with either. */}
          <p className="mt-2 text-[0.85rem] leading-snug opacity-75">
            {study.roles}
          </p>

          <p className="mt-3 text-[0.95rem] leading-relaxed">{study.blurb}</p>

          {/* No CTA button — the whole card is the link, so a pill would read as
              a second target. "Coming soon" stays as a plain status label. */}
          {study.comingSoon && (
            <p className="mt-4 text-[0.85rem] uppercase tracking-wide opacity-75">
              Coming Soon
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
