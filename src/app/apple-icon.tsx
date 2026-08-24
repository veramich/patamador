import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// iOS home-screen icon (Next.js apple-icon file convention). Generated at build
// time so it works under `output: export`.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Required under `output: export` — bakes the icon into `out/`.
export const dynamic = "force-static";

// Brand color (kept in sync with globals.css).
const PINE = "#123c38";

const logo = readFileSync(join(process.cwd(), "public/assets/PA-logo.png"));
const LOGO_SRC = `data:image/png;base64,${logo.toString("base64")}`;

export default function AppleIcon() {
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
        <img src={LOGO_SRC} width={132} height={132} alt="" />
      </div>
    ),
    { ...size }
  );
}
