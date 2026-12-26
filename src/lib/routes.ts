/** Every public route, used by sitemap.xml and llms.txt. */
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { articles } from "@/lib/insights";

export type RouteEntry = { path: string; title: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export function allRoutes(): RouteEntry[] {
  return [
    { path: "/", title: "Home", priority: 1, changeFrequency: "monthly" },
    ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.name, priority: 0.9, changeFrequency: "monthly" as const })),
    ...projects.map((p) => ({ path: `/work/${p.slug}`, title: `${p.title} (case study)`, priority: 0.7, changeFrequency: "monthly" as const })),
    ...articles.map((a) => ({ path: `/insights/${a.slug}`, title: a.title, priority: 0.7, changeFrequency: "yearly" as const })),
    
  ];
}
