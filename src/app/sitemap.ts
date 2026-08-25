import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { SITE_URL } from "@/lib/site";

// Required under `output: export` — emits a static sitemap.xml into `out/`.
export const dynamic = "force-static";

/**
 * Last-commit time for a source file, or null outside a git checkout (CI that
 * clones shallow, a tarball deploy). Runs at build time only — this module is
 * evaluated during `next build`, never in the browser.
 */
function lastCommitDate(file: string): Date | null {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : null;
  } catch {
    return null;
  }
}

/**
 * Newest commit time across the files that render a page, falling back to build
 * time when git isn't available.
 *
 * `lastModified` is the only sitemap hint Google still acts on — it ignores
 * `changefreq` and `priority` entirely, which is why neither is emitted below.
 * Deriving the date from git keeps it honest: a deploy that doesn't touch a
 * page no longer claims that page changed.
 */
function lastModified(...files: string[]): Date {
  const dates = files
    .map(lastCommitDate)
    .filter((d): d is Date => d !== null);

  return dates.length
    ? new Date(Math.max(...dates.map((d) => d.getTime())))
    : new Date();
}

// Case studies without a hand-built route render through the shared template,
// so their content depends on the template and the data file too.
const CASE_STUDY_TEMPLATE = ["src/app/[slug]/page.tsx", "src/lib/caseStudies.ts"];

/** Case studies with their own route under src/app/<slug>/. */
const OWN_PAGE_PATHS: Record<string, string> = {
  vendormaps: "src/app/vendormaps/page.tsx",
  "big-decisions": "src/app/big-decisions/page.tsx",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: lastModified("src/app/page.tsx", "src/lib/caseStudies.ts"),
    },
    ...CASE_STUDIES.map((study) => {
      const ownPage = OWN_PAGE_PATHS[study.slug];

      return {
        url: `${SITE_URL}/${study.slug}`,
        lastModified: ownPage
          ? lastModified(ownPage, "src/lib/caseStudies.ts")
          : lastModified(...CASE_STUDY_TEMPLATE),
      };
    }),
  ];
}
