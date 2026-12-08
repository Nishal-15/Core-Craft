import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Websites, online stores, SEO and GEO. | Core Craft";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Services", title: "Websites, online stores, SEO and GEO." });
}
