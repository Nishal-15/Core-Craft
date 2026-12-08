import { renderOg, ogSize, ogContentType } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Work we've shipped. | Core Craft";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Selected work", title: "Work we've shipped." });
}
