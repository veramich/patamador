import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME, ROLE, SITE_TITLE } from "@/lib/site";

// Statically generated at build time (works under `output: export`) so link
// previews on social + messaging apps show a portrait card instead of a bare
// URL.
export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Required under `output: export` — bakes the image at build time into `out/`.
export const dynamic = "force-static";

// Brand colors (kept in sync with --color-pine / --color-cream in globals.css).
const PINE = "#123c38";
const CREAM = "#faf6ee";
const GOLD = "#fdb31e";

export default async function Image() {
  // Satori caps the whole bundle — JSX, fonts, and images — at 500KB, so both
  // assets here are build-time-only copies sized for this card: the portrait is
  // downscaled from the 606KB PNG the About page uses, and Joan is the same
  // display face as the site's headings (next/font/google only yields a CSS
  // variable, so ImageResponse needs the raw file).
  const [portrait, joan] = await Promise.all([
    readFile(join(process.cwd(), "assets/og-portrait.jpg")),
    readFile(join(process.cwd(), "assets/Joan-Regular.ttf")),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          background: PINE,
          padding: 80,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portraitSrc}
          alt=""
          width={360}
          height={360}
          style={{
            width: 360,
            height: 360,
            borderRadius: "50%",
            objectFit: "cover",
            border: `6px solid ${GOLD}`,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, color: CREAM, lineHeight: 1.1 }}>
            {SITE_NAME}
          </div>
          {/* Gold rule echoes the site's underline accent. */}
          <div
            style={{
              width: 120,
              height: 5,
              background: GOLD,
              marginTop: 24,
              marginBottom: 24,
            }}
          />
          <div style={{ fontSize: 34, color: CREAM, opacity: 0.85, lineHeight: 1.3 }}>
            {ROLE}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Joan",
          data: joan,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
