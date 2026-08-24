import Image from "next/image";

/**
 * Building blocks shared by the VendorMaps case study. Kept in one file because
 * they only make sense together — each is a thin wrapper over the same
 * centered-column rhythm the rest of the site uses.
 */

/** Centered section heading with the page's standard top spacing. */
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-center text-3xl sm:text-4xl">{children}</h2>
  );
}

/**
 * A body paragraph. Case-study copy is denser than marketing copy, so it runs
 * a little narrower than `max-w-prose` and stays left-aligned on desktop — long
 * centered paragraphs are hard to track back to the next line.
 */
export function Copy({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mx-auto max-w-[42rem] text-[0.95rem] leading-relaxed sm:text-base ${className}`}
    >
      {children}
    </p>
  );
}

/**
 * A framed image. Screenshots of the app are already rounded with their own
 * device bezel, so `bare` skips the card treatment and just centers the image.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  bare = false,
  preload = false,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  bare?: boolean;
  preload?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      className={`h-auto w-full ${
        bare ? "" : "overflow-hidden rounded-[1.25rem]"
      } ${className}`}
    />
  );
}

export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2">
      <Image
        src={before}
        alt={beforeAlt}
        width={315}
        height={591}
        sizes="(max-width: 768px) 40vw, 10rem"
        className="h-auto min-w-0 flex-1"
      />

      {/* aria-hidden: the alt text already carries the before/after meaning. */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 shrink-0 fill-pine sm:w-5 md:w-6"
      >
        <path d="M2 9.5h13.2l-4.6-4.6L12 3.5 19 10.5l-7 7-1.4-1.4 4.6-4.6H2z" />
      </svg>

      <Image
        src={after}
        alt={afterAlt}
        width={299}
        height={591}
        sizes="(max-width: 768px) 40vw, 10rem"
        className="h-auto min-w-0 flex-1"
      />
    </div>
  );
}

/**
 * One numbered step in "The Process". Image and text sit side by side from `md`
 * up and stack on mobile, matching the design. `reverse` flips the desktop
 * order so consecutive steps alternate.
 */
export function ProcessStep({
  step,
  title,
  children,
  image,
  reverse = false,
  /**
   * Widens the image column for the step holding two phones side by side.
   * On mobile it drops the cap entirely so the pair gets the full column —
   * capped, each phone would be about half of 20rem and unreadable.
   */
  wideImage = false,
}: {
  step: number;
  title?: string;
  children: React.ReactNode;
  /** Optional — a step with no artwork renders as a centered text block. */
  image?: React.ReactNode;
  reverse?: boolean;
  wideImage?: boolean;
}) {
  // Capped and centered rather than filling the page container: at full width
  // the image and text drift to opposite edges with dead space between them.
  return (
    <div
      className={`mx-auto flex max-w-[44rem] flex-col items-center gap-6 md:gap-10 ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {image ? (
        <div
          className={`w-full shrink-0 ${
            wideImage ? "md:max-w-[24rem]" : "max-w-[16rem] md:max-w-[18rem]"
          }`}
        >
          {image}
        </div>
      ) : null}

      {/* With no image the text has the row to itself, so it stays centered
          rather than hugging the left edge of a 44rem column. */}
      <div
        className={
          image ? "text-center md:flex-1 md:text-left" : "text-center md:flex-1"
        }
      >
        <h3 className="text-xl sm:text-2xl">{title ?? `Step ${step}`}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

/**
 * One feature in "The Product" — a phone screenshot beside its description.
 * Two of these sit side by side on desktop (a 2×2 grid overall) and stack on
 * mobile. The screenshot column is fixed-width so all four cards align.
 */
export function ProductCard({
  title,
  children,
  src,
  alt,
  // Rendered width comes from the classes below, so these only set the aspect
  // ratio Next reserves while loading. The defaults match the VendorMaps
  // screenshots; other case studies pass their own so the box doesn't reflow.
  width = 497,
  height = 1016,
}: {
  title: string;
  children: React.ReactNode;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-[1.5rem] bg-cream-200/60 px-5 py-8 sm:flex-row sm:items-start sm:gap-6 sm:text-left">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 640px) 11rem, 12rem"
        className="h-auto w-44 shrink-0 sm:w-40 md:w-48"
      />

      <div className="text-center sm:text-left">
        <h3 className="text-xl sm:text-2xl">{title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
