import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export — outputs a plain `out/` folder for Cloudflare Pages.
  output: "export",
  // Static export can't run the on-demand image optimizer, so serve images as-is.
  images: { unoptimized: true },
  // Dev only: let phones on the LAN load /_next dev assets, otherwise the page
  // renders but never hydrates and nothing is clickable.
  allowedDevOrigins: ["10.0.0.41"],
};

export default nextConfig;
