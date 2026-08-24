/**
 * Press coverage of the Locals Only Passport, shown in the "Latest Project"
 * section on the home and about pages. Order here is the order they appear.
 *
 * Featured images are copied into /public/images/press rather than hotlinked —
 * the site is a static export with the image optimizer off, so a remote URL
 * would be loaded straight from the publisher on every visit.
 */
export type PressArticle = {
  /** Publication the piece ran in. */
  outlet: string;
  /** Headline as published. */
  headline: string;
  /** Publish date, already formatted for display. */
  date: string;
  /** Local copy of the article's featured image. */
  image: string;
  /** Describes the featured image for screen readers. */
  imageAlt: string;
  href: string;
};

export const PRESS_ARTICLES: PressArticle[] = [
  {
    outlet: "La Opinión",
    headline:
      "Proyecto promueve la gastronomía que ofrece el South Central de Los Ángeles",
    date: "August 3, 2026",
    image: "/images/press/laopinion.jpg",
    imageAlt:
      "The Locals Only Passport booklet held up in front of a South Central Los Angeles food business.",
    href: "https://laopinion.com/2026/08/03/proyecto-promueve-la-gastronomia-que-ofrece-el-south-central-de-los-angeles/",
  },
  {
    outlet: "LA Local",
    headline:
      "The Locals Only Passport will take you on a deal-driven tour of small businesses in South Central",
    date: "June 8, 2026",
    image: "/images/press/thelalocal.jpg",
    imageAlt:
      "The little blue Locals Only Passport coupon booklet featuring 16 South Central small businesses.",
    href: "https://thelalocal.org/resources/south-central-la-locals-only-passport-small-businesses/",
  },
  {
    outlet: "CALÓ NEWS",
    headline:
      "With the Locals Only Passport, every dollar spent stays in South Central LA",
    date: "June 12, 2026",
    image: "/images/press/calonews.jpg",
    imageAlt:
      "The team behind the Locals Only Passport with the booklet in South Central Los Angeles.",
    href: "https://www.calonews.com/featured-topics/culture/with-the-locals-only-passport-every-dollar-spent-stays-in-south-central-la/article_c17ba4bf-782b-4e26-99af-0681ac0bd11c.html",
  },
];
