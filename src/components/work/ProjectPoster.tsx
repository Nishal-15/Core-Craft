/**
 * ProjectPoster: card for a project.
 *   Shot   = the project's home-page screenshot, clean, linking to the case study.
 *   Below  = status · year · date chip, title, a 2-line summary and either an
 *            external "Visit" link or an "Ongoing" chip.
 * The external link is a sibling of the case-study link, never nested inside it.
 * Hover/focus styles live in globals.css (.poster-*).
 */
import Link from "next/link";
import type { Project } from "@/data/projects";
import { timelineLabel } from "@/data/projects";
import { ArrowUpRight } from "@/components/ui/Icons";
import { StatusPill } from "./CaseCard";

function ProjectLink({ project }: { project: Project }) {
  if (project.url && project.urlLabel) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1.5 text-sm text-fg">
        {project.urlLabel}
        <ArrowUpRight className="h-3.5 w-3.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ongoing px-3 py-1 text-xs text-fg">
      {project.statusNote ?? "Ongoing"}
    </span>
  );
}

export function ProjectPoster({ project }: { project: Project }) {
  return (
    <article>
      <Link href={`/work/${project.slug}`} aria-label={`View details: ${project.client} case study`} className="poster-link relative block rounded-2xl">
        <div className="poster-face relative aspect-[2/1] overflow-hidden rounded-2xl border border-line bg-card">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={720}
            loading="lazy"
            decoding="async"
            className="poster-shot h-full w-full object-cover object-top"
          />
          <span aria-hidden="true" className="poster-pill absolute bottom-3 right-3 rounded-full bg-fg px-4 py-2 text-sm font-medium text-base">
            View details
          </span>
        </div>
      </Link>

      <div className="mt-4 space-y-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <StatusPill status={project.status} />
          <span>{project.year}</span>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs tabular-nums text-fg/90">
            <span className="sr-only">Timeline: </span>
            {timelineLabel(project)}
          </span>
        </div>
        <h3 className="font-display text-[1.125rem] font-semibold leading-tight">{project.title}</h3>
        <p className="line-clamp-2 text-[0.9375rem] text-muted">{project.summary}</p>
        <ProjectLink project={project} />
      </div>
    </article>
  );
}
