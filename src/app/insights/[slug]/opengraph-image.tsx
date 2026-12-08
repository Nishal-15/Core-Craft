import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { articles, getArticle } from "@/lib/insights";

export const dynamicParams = false;
export const alt = "Core Craft insight";
export const size = ogSize;
export const contentType = ogContentType;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug)!;
  return renderOg({ kicker: "Insights", title: a.title });
}
