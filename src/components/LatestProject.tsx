import Image from "next/image";
import { PRESS_ARTICLES } from "@/lib/pressArticles";

/**
 * "Read About My Latest Project" — press coverage of the Locals Only Passport,
 * shown on both the home and about pages.
 *
 * Styled to match the case study cards on /work: cream-200/60 rounded card, the
 * whole card is the link, and the pill at the bottom is a styled span (not a
 * nested anchor) that reacts to the card's hover via `group-hover`. Unlike the
 * case studies these link off-site, so they open in a new tab.
 */
export default function LatestProject() {
  return (
    <section id="latest-project" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <h2 className="text-center text-3xl md:text-4xl">
          Read About My{" "}
          <span className="subheader">Latest Project</span>
        </h2>
        <p className="mx-auto mt-3 max-w-prose text-center text-[0.95rem] leading-relaxed">
          The Locals Only Passport - a coupon booklet for 16 small
          businesses in South Central LA. Read about it on the links below.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-8">
          {PRESS_ARTICLES.map((article) => (
            <a
              key={article.href}
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-[1.5rem] bg-cream-200/60 px-6 py-8 text-center transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-[1rem] border-2 border-pine">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20rem"
                  className="object-cover transition-transform duration-300 motion-safe:[@media(hover:hover)]:group-hover:scale-105"
                />
              </div>

              {/* Outlet + date read as a caption on the headline — subdued so
                  they sit above it without competing. */}
              <p className="mt-5 text-[0.85rem] leading-snug opacity-75">
                {article.outlet} &middot; {article.date}
              </p>

              <h3 className="mt-2 text-xl leading-snug">{article.headline}</h3>

              {/* `mt-auto` keeps the pills aligned across the row even though
                  the headlines run to different lengths. */}
              <span className="btn btn-primary mx-auto mt-6 flex w-full max-w-[18rem] group-hover:bg-pine-700 md:mt-auto">
                Read Article
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
