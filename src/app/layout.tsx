import type { Metadata, Viewport } from "next";
import { Joan, Inter, Chivo } from "next/font/google";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  ROLE,
} from "@/lib/site";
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

const DESCRIPTION = SITE_DESCRIPTION;


// Fuller blurb used for structured data (no length penalty there).
const LONG_DESCRIPTION =
  "Patricia Amador is a full-stack developer and product designer in Los Angeles. She builds websites, brand identities, and digital products for small businesses — pairing hands-on engineering with design that makes the work legible to the people it's for.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "full-stack developer",
    "product designer",
    "graphic designer",
    "web development",
    "portfolio",
    "UI design",
    "brand identity",
    "Los Angeles developer",
    "Latina developer",
    "Patricia Amador",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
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
    title: SITE_TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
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

// Structured data (schema.org). This is a personal portfolio, so the subject is
// a Person rather than the business site's ProfessionalService — that's what
// lets search engines attribute the work to Patricia herself.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: ROLE,
  description: LONG_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    addressCountry: "US",
  },
  knowsAbout: [
    "Full-stack development",
    "Web development",
    "Product design",
    "UI/UX design",
    "Brand identity design",
    "Graphic design",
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
