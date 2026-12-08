import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { projects, getProject } from "@/data/projects";

export const dynamicParams = false;
export const alt = "Core Craft case study";
export const size = ogSize;
export const contentType = ogContentType;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)!;
  return renderOg({ kicker: `Case study · ${p.category}`, title: p.title });
}
