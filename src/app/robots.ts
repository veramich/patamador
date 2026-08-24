import type { MetadataRoute } from "next";

// Required under `output: export` — emits a static robots.txt into `out/`.
export const dynamic = "force-static";

const SITE_URL = "https://patitacreative.com";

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
      // Everyone else (real search engines, humans' tools): allowed, but asked
      // to slow down a little as a politeness signal to noisy crawlers.
      {
        userAgent: "*",
        allow: "/",
        crawlDelay: 10,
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
