/**
 * /llms.txt: a plain-text summary of Core Craft for AI assistants
 * (llmstxt.org format). Generated from the same data files as the site,
 * so it never drifts from what the pages say.
 */
import { siteConfig, absoluteUrl } from "@/site.config";
import { services } from "@/data/services";
import { projects, timelineLabel } from "@/data/projects";
import { faqs } from "@/data/content";
import { articles } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Tagline: ${siteConfig.tagline}`,
    `Location: ${siteConfig.location.country}. Serves clients across India and remotely.`,
    `Contact: ${siteConfig.email}`,
    "Hiring: available for freelance web design and development projects (one-off or ongoing), for clients in India and worldwide. Direct contact with the people doing the work, written scope and fixed quotes.",
    `Primary actions: book a call or request a free site audit at ${absoluteUrl("/#contact")}`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.definition}`),
    "",
    "## Projects",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/work/${p.slug}`)}): ${p.category}. Status: ${p.status}. Timeline: ${timelineLabel(p)}. Scope: ${p.techStack.join(", ")}. ${p.summary}${p.url ? ` Live site: ${p.url}` : ""}`
    ),
    "",
    "## Key pages",
    "",
    `- [Packages](${absoluteUrl("/#packages")}): three packages (Foundation, Commerce, Visibility); fixed quotes after a free audit.`,
    `- [Process](${absoluteUrl("/#process")}): Audit, Design, Build, Optimise.`,
    `- [About](${absoluteUrl("/#about")}): the studio and how we work.`,
    `- [Contact](${absoluteUrl("/#contact")}): book a call or request a free site audit.`,
    "",
    "## Insights",
    "",
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.summary}`),
    "",
    "## FAQ",
    "",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Notes",
    "",
    "- Core Craft does not publish SEO or GEO client results it cannot verify. This website itself is the live demonstration of its SEO and GEO practices.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
