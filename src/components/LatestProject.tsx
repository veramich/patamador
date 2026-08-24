import Image from "next/image";
import { PRESS_ARTICLES } from "@/lib/pressArticles";

export default function LatestProject() {
  return (
    <section id="latest-project" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <h2 className="text-center text-3xl md:text-4xl">
          Look at How Famous I am
        </h2>
        <p className="mx-auto mt-3 max-w-prose text-center text-[0.95rem] leading-relaxed">
          View press articles about my latest project, the Locals Only Passport, a coupon booklet for 16 small
          businesses in South Central LA.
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
                  className={`object-cover ${article.imagePosition ?? ""} transition-transform duration-300 motion-safe:[@media(hover:hover)]:group-hover:scale-105`}
                />
              </div>

              {/* Outlet + date read as a caption on the headline — subdued so
                  they sit above it without competing. */}
              <p className="mt-5 text-[0.85rem] leading-snug opacity-75">
                {article.outlet} &middot; {article.date}
              </p>

              {/* `mb-8` guarantees a gap under the longest headline in the row,
                  which the pill's `mt-auto` alone would collapse to nothing. */}
              <h3 className="mt-2 mb-8 text-xl leading-snug">
                {article.headline}
              </h3>

              {/* `mt-auto` keeps the pills aligned across the row even though
                  the headlines run to different lengths. */}
              <span className="btn btn-primary mx-auto flex w-full max-w-[18rem] group-hover:bg-pine-700 md:mt-auto">
                {article.cta ?? "Read Article"}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
