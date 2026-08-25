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
  // The ENTIRE card is the link. There are no other interactive elements inside
  // (the image is decorative, "Learn More" is plain text styled as a pill),
  // so a single wrapping <Link> is valid and makes the whole surface clickable
  // with no overlay tricks. `group` lets the card's own hover drive the lift.
  return (
    <Link
      href={`/${study.slug}`}
      className="group block rounded-[1.5rem] bg-cream-200/60 px-6 py-10 transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 md:px-10"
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
            className="h-auto w-full transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-2"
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

          {/* Visual affordance only — the whole card is already the link, so
              this is a styled span, not a nested anchor. It shares the card's
              hover via `group-hover`. */}
          <span className="btn btn-primary mt-7 flex w-full max-w-[18rem] group-hover:bg-pine-700 mx-auto md:mx-0">
            {study.comingSoon ? "Coming Soon" : "Learn More"}
          </span>
        </div>
      </div>
    </Link>
  );
}
