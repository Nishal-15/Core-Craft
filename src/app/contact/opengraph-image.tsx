import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Let's talk about your site. | Core Craft";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Contact", title: "Let's talk about your site." });
}
