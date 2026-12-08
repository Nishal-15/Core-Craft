import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Clear scope. Fixed quotes. | Core Craft";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Packages", title: "Clear scope. Fixed quotes." });
}
