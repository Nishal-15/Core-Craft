/** Every public route, used by sitemap.xml and llms.txt. */
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { articles } from "@/lib/insights";

export type RouteEntry = { path: string; title: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export function allRoutes(): RouteEntry[] {
  return [
    { path: "/", title: "Home", priority: 1, changeFrequency: "monthly" },
    { path: "/services", title: "Services", priority: 0.9, changeFrequency: "monthly" },
    ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.name, priority: 0.9, changeFrequency: "monthly" as const })),
    { path: "/work", title: "Work", priority: 0.8, changeFrequency: "monthly" },
    ...projects.map((p) => ({ path: `/work/${p.slug}`, title: `${p.title} (case study)`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/packages", title: "Packages", priority: 0.8, changeFrequency: "monthly" },
    { path: "/process", title: "Process", priority: 0.6, changeFrequency: "yearly" },
    { path: "/about", title: "About", priority: 0.6, changeFrequency: "yearly" },
    { path: "/insights", title: "Insights", priority: 0.7, changeFrequency: "weekly" },
    ...articles.map((a) => ({ path: `/insights/${a.slug}`, title: a.title, priority: 0.7, changeFrequency: "yearly" as const })),
    { path: "/contact", title: "Contact / Book a call", priority: 0.9, changeFrequency: "yearly" },
  ];
}
