# Patita Creative

Marketing site for **Patita Creative** — websites and branding for small
businesses, with a focus on underrepresented communities. Built with Next.js
(App Router), TypeScript, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Project structure

```
src/
  app/
    layout.tsx      # fonts (Fraunces + Nunito Sans), metadata/SEO
    page.tsx        # composes the one-page site
    globals.css     # design system: brand palette, buttons, form styles
  components/
    Header.tsx      # sticky nav + mobile menu + skip link
    Hero.tsx
    About.tsx       # South Central story + UX background
    Services.tsx
    Work.tsx        # featured VendorMaps + Espressaria Café + SCLA Clips
    Pricing.tsx     # Starter $80 / Growth $300 / Custom $500+
    Contact.tsx     # accessible contact form
    Footer.tsx
    Logo.tsx        # "Patita" paw wordmark
```

## Brand palette

Defined as Tailwind theme tokens in `src/app/globals.css`:

| Token   | Hex       | Use                  |
| ------- | --------- | -------------------- |
| `pine`  | `#123C38` | Primary / ink        |
| `sage`  | `#8EA498` | Muted / secondary    |
| `gold`  | `#FDB31E` | Accent / primary CTA |
| `rust`  | `#CB7018` | Accent / hover       |
| `olive` | `#414B0E` | Optional accent      |
| `cream` | `#FAF6EE` | Background surface    |

## Things to customize

- **Contact form** — `src/components/Contact.tsx` currently simulates a submit.
  Wire `handleSubmit` to a real endpoint (a Next.js route handler at
  `/api/contact`, or a service like Formspree / Resend).
- **Email address** — replace `hello@patitacreative.com` in `Contact.tsx` and
  `Footer.tsx`.
- **Portrait** — `About.tsx` uses a placeholder; drop in a real photo.
- **Domain** — update `siteUrl` in `src/app/layout.tsx` for correct SEO/OG tags.
