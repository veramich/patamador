import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Required under `output: export` — emits a static robots.txt into `out/`.
export const dynamic = "force-static";

// AI / LLM training + scraping crawlers we don't want harvesting the site.
// Search-engine indexers (Googlebot, Bingbot, …) are intentionally NOT listed
// here — blocking those would hurt discoverability, which defeats the point of
// a marketing site.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "PerplexityBot",
  "Perplexity-User",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "FacebookBot",
  "Diffbot",
  "cohere-ai",
  "Omgilibot",
  "ImagesiftBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Everyone else (real search engines, humans' tools): allowed.
      //
      // Deliberately no `crawlDelay` here. Google ignores it outright, but Bing
      // honors it — on a handful of pages that buys no protection and only
      // slows down how fast changes get re-indexed. The AI crawlers below are
      // blocked by name, which is what actually keeps the noisy traffic out.
      {
        userAgent: "*",
        allow: "/",
      },
      // Known AI training / scraping bots: keep out entirely.
      {
        userAgent: AI_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
