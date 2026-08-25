# Patricia Amador — Portfolio

Personal portfolio site for **Patricia Amador**, product designer, at
[patamador.com](https://patamador.com). One page covering home, work, and about,
plus a detail page per case study. Built with Next.js 16 (App Router),
React 19, TypeScript, and Tailwind CSS v4, exported as static HTML.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build; writes static HTML to `out/`
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Deployment

`next.config.ts` sets `output: "export"`, so `npm run build` emits a plain
`out/` folder for Cloudflare Pages. Two consequences worth remembering:

- Image optimization is off (`images.unoptimized`) — images ship as authored.
- Anything under `app/` that produces a file (`sitemap.ts`, `robots.ts`,
  `manifest.ts`) must be `force-static`.

## Project structure

```
src/
  app/
    layout.tsx            # fonts (Joan + Inter + Chivo), metadata/SEO
    page.tsx              # the one-page site: hero, work, about
    globals.css           # design system: palette, type scale, buttons
    [slug]/page.tsx       # shared case-study template
    vendormaps/page.tsx   # hand-built case study
    big-decisions/page.tsx
    sitemap.ts            # lastModified derived from git history
    robots.ts, manifest.ts, icon.tsx, apple-icon.tsx, opengraph-image.tsx
  components/
    Header.tsx            # sticky nav + mobile menu + skip link
    Footer.tsx
    home/Hero.tsx
    work/                 # CaseStudyCard, CaseStudyList, CaseStudySection,
                          # LeaveSiteButton
    about/                # Skills, SkillBlock
    GetInTouch.tsx, EmailLink.tsx, ContactIcons.tsx
    LatestProject.tsx, SectionBreak.tsx, ScrollToTopButton.tsx
  lib/
    site.ts               # single source of truth for name, URL, contact
    caseStudies.ts        # case-study data; drives /[slug] routes
    pressArticles.ts
    sharedMetadata.ts
```

## Content

Case studies live in `src/lib/caseStudies.ts`. Adding an entry there adds a card
on the home page and a `/<slug>` page rendered by the shared `[slug]` template —
no new route file needed. `vendormaps` and `big-decisions` have their own routes
that override the template; `south-central-clips` uses it.

Site identity — name, role, `SITE_URL`, description, LinkedIn, and the contact
address — lives in `src/lib/site.ts`. Change it there rather than inline; SEO
metadata, the sitemap, robots, manifest, and the contact links all read from it.

The email address is stored split into user and domain parts and reassembled by
`EmailLink.tsx` after hydration, so it never appears as a harvestable string in
the exported HTML.

## Sitemap

`src/app/sitemap.ts` derives each page's `lastModified` from the last commit
touching the files that render it, falling back to build time outside a git
checkout. `changefreq` and `priority` are deliberately omitted — Google ignores
both.

## Design tokens

Defined as Tailwind theme tokens in `src/app/globals.css`.

| Token   | Hex       | Use                  |
| ------- | --------- | -------------------- |
| `pine`  | `#123C38` | Primary / ink        |
| `sage`  | `#8EA498` | Muted / secondary    |
| `gold`  | `#FDB31E` | Accent / primary CTA |
| `rust`  | `#CB7018` | Accent / hover       |
| `olive` | `#414B0E` | Optional accent      |
| `cream` | `#FAF6EE` | Background surface   |

Type: **Joan** for headings, **Inter** for body and captions, **Chivo** for
italic emphasis.

## Note on Next.js version

This repo pins Next.js 16, which differs from older App Router conventions.
See `AGENTS.md` — check `node_modules/next/dist/docs/` before writing code
against APIs you remember from earlier versions.
