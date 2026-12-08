import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Websites that rank on Google and get cited by AI. | Core Craft";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Web studio", title: "Websites that rank on Google and get cited by AI." });
}
