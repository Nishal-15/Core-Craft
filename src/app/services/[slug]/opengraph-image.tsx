import { renderOg, ogSize, ogContentType } from "@/lib/og";
import { services, getService } from "@/data/services";

export const dynamicParams = false;
export const alt = "Core Craft service";
export const size = ogSize;
export const contentType = ogContentType;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug)!;
  return renderOg({ kicker: `${s.index} / Service`, title: s.name });
}
