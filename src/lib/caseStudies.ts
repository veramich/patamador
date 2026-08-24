import type { CaseStudy } from "@/components/work/CaseStudyCard";

/**
 * Case studies shown on /work, and the source of the /work/[slug] detail
 * routes. Order here is the order they appear on the page.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "vendormaps",
    name: "VendorMaps",
    blurb:
      "This one is a passion project of mine. VendorMaps is a community-based directory of non-brick-and-mortar businesses. The goal is to provide higher visibility to small businesses through this platform.",
    screenshot: "/images/work/VendorMaps.png",
    swatch: "/images/work/Swatch-Orange.png",
    screenshotAlt:
      "The VendorMaps app showing a map of Los Angeles with street vendor, food truck, and home-based business listings.",
    roles:
      "Sole Creator",
    website: "https://vendormaps.net",
  },
  {
    slug: "big-decisions",
    name: "Big Decisions",
    blurb:
      "Big Decisions is a concept idea. This app will help users make big decisions by walking them through decision making processes.",
    screenshot: "/images/work/BigDecisions.png",
    swatch: "/images/work/Swatch-Blue.png",
    screenshotAlt:
      "The Big Decisions app on an iPhone, listing options for the decision “What should I do after I graduate?”",
    roles: "Concept Designer",
  },
  {
    slug: "south-central-clips",
    name: "South Central Clips",
    blurb:
      "South Central Clip's website is an informational site where users can learn about the social enterprise, its mission, and its projects. The main goal is to convince grant donors to support its cause.",
    screenshot: "/images/work/SouthCentralClips.png",
    swatch: "/images/work/Swatch-Yellow.png",
    screenshotAlt:
      "The South Central Clips website homepage, headlined “A Love Letter to South Central.”",
    roles: "Product Designer, Full Stack Developer",
    comingSoon: true,
    website: "https://sclaclips.com",
  },
  {
    slug: "juan-amador",
    name: "Juan Amador",
    blurb:
      "Juan Amador's website is an informational website where users can learn more about the author, the book, and the book tour. The main goal of this website is to motivate users to purchase his book.",
    screenshot: "/images/work/JuanAmador.png",
    swatch: "/images/work/Swatch-Red.png",
    screenshotAlt:
      "The Juan Amador author website, featuring his poetry book Pimping My Trauma.",
    roles: "Product Designer, Full Stack Developer",
    comingSoon: true,
    website: "https://juanamadorpoet.com",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
