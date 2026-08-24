import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Statically generated at build time (works under `output: export`) so link
// previews on social + messaging apps show the branded logo card instead of a
// bare URL.
export const alt =
  "Patita Creative — Website & Branding Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Required under `output: export` — bakes the image at build time into `out/`.
export const dynamic = "force-static";

// Pine background matches the logo's own backdrop so it fills the OG frame
// seamlessly (kept in sync with --color-pine in globals.css).
const PINE = "#123c38";

export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/PatitaFullLogo.png"),
    "base64"
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: PINE,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="Patita Creative" width={840} height={455} />
      </div>
    ),
    { ...size }
  );
}
