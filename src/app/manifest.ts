import type { MetadataRoute } from "next";

// Required under `output: export` — emits a static manifest.webmanifest into `out/`.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Patita Creative — Web & Brand Design Services",
    short_name: "Patita Creative",
    description:
      "Low-cost websites, brand identity, and product photography for small businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ee", // cream
    theme_color: "#123c38", // pine
    icons: [
      {
        // SVG paw mark (served by app/icon.svg) scales to any size.
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
