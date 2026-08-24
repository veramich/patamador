import type { Metadata, Viewport } from "next";
import { Joan, Inter, Chivo } from "next/font/google";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import "./globals.css";

// Tints the mobile browser UI (address bar) to the brand pine.
export const viewport: Viewport = {
  themeColor: "#123c38",
};

// Headers & subheaders (subheaders use a text-stroke to fake bold —
// Joan ships as a single 400 weight only).
const joan = Joan({
  variable: "--font-joan",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Body & captions.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

// Italic emphasis words.
const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  style: "italic",
  display: "swap",
});

const SITE_URL = "https://patitacreative.com";
const SITE_NAME = "Patita Creative";
const DESCRIPTION =
  "Low-cost websites, brand identity, and product photography for small businesses. Show up online with confidence, clarity, and style — rooted in South Central LA.";

// Fuller, on-brand blurb used for structured data (no length penalty there).
const LONG_DESCRIPTION =
  "Patita Creative offers low-cost website and branding services for small businesses. We help you show up online with confidence, clarity, and style — whether you need a brand identity, a website, or product photography that does your work justice. Have a creative idea but don't know where to start? We're here to bring your vision to life.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Patita Creative — Web & Brand Design Services",
    template: "%s · Patita Creative",
  },
  description: DESCRIPTION,
  keywords: [
    "web design",
    "branding",
    "brand identity",
    "small business website",
    "affordable web design",
    "product photography",
    "Los Angeles web designer",
    "South Central LA",
    "logo design",
    "Latina designer",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: "Patricia Amador (Patita)" }],
  creator: "Patricia Amador",
  // Home page is the canonical root; per-page canonicals are set in each page.
  alternates: {
    canonical: "/",
  },
  // Rich link previews for social + messaging apps. The OG/Twitter images are
  // supplied automatically by app/opengraph-image.tsx.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Patita Creative — Web & Brand Design Services",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Patita Creative — Web & Brand Design Services",
    description: DESCRIPTION,
  },
  // Real search engines stay welcome (good for discoverability); the AI opt-out
  // signals below ask model trainers / image scrapers not to reuse our content.
  // This complements the hard blocks in app/robots.ts.
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  other: {
    robots: "noai, noimageai",
  },
};

// Structured data (schema.org) so search engines can surface Patita Creative as
// a local professional service — good for local/small-business search results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  description: LONG_DESCRIPTION,
  slogan: "Show up online with confidence, clarity, and style.",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  areaServed: "Los Angeles, CA",
  founder: {
    "@type": "Person",
    name: "Patricia Amador",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    addressCountry: "US",
  },
  knowsAbout: [
    "Web design",
    "Web development",
    "Brand identity design",
    "Graphic design",
    "Product photography",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      "Website design & development",
      "Brand identity design",
      "Product photography",
    ].map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service },
    })),
  },
  sameAs: [
    "https://www.instagram.com/patitacreative/",
    "https://www.tiktok.com/@patitacreative",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${joan.variable} ${inter.variable} ${chivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* Shows itself only after the visitor scrolls, so pages that fit on
            one screen are unaffected. */}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
