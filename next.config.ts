import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/**
 * Core Craft: static export for Cloudflare Pages.
 * `next build` writes the whole site to /out. The contact form backend
 * lives in /functions (Cloudflare Pages Functions), outside the Next app.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Clean URLs: /about is served from about.html by Cloudflare Pages.
  trailingSlash: false,
  // No image optimisation server in a static export; images are pre-optimised (AVIF/WebP) by hand.
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  reactStrictMode: true,
  poweredByHeader: false,
};

// Plugins as strings so they work with Turbopack. remark-gfm = tables, strikethrough, autolinks.
const withMDX = createMDX({ options: { remarkPlugins: [["remark-gfm", {}]] } });

export default withMDX(nextConfig);
