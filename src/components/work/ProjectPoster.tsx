/**
 * ProjectPoster: small portrait "poster" card for a project.
 *   Poster  = vertical gradient (tint → near-black), white line icon, client name
 *             and caption in the dark lower half, an outlined numeral peeking out
 *             behind its left edge. The whole poster is ONE link to the case study.
 *   Below   = (on the page background) status · year · date chip, title, a 2-line
 *             summary and either an external "Visit" link or an "Ongoing" chip.
 * The external link is a sibling of the poster link, never nested inside it.
 * Hover/focus styles live in globals.css (.poster-*).
 */
import Link from "next/link";
import type { Project } from "@/data/projects";
import { timelineLabel } from "@/data/projects";
import { palette } from "@/lib/themes";
import { ArrowUpRight } from "@/components/ui/Icons";
import { StatusPill } from "./CaseCard";
import { PosterIcon } from "./PosterIcons";

type Props = {
  project: Project;
  /** 1-based position, drawn as the outlined numeral (omit to hide it). */
  number?: number;
  /** Heading level for the title (h2 on /work, h3 elsewhere). */
  headingLevel?: 2 | 3;
  className?: string;
};

const POSTER_BASE = "#121212";

/** Vertical gradient: saturated tint at the top, fading to near-black by ~70%. */
const posterBackground = (tint: string) =>
  `linear-gradient(180deg, ${tint} 0%, color-mix(in srgb, ${tint} 45%, ${POSTER_BASE}) 38%, ${POSTER_BASE} 72%)`;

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
      {project.statusNote ?? "In progress"}
    </span>
  );
}

export function ProjectPoster({ project, number, headingLevel = 3, className = "" }: Props) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const tint = palette.posterTints[project.slug] ?? palette.tints[project.slug] ?? palette.line;

  return (
    <article className={`relative ${className}`} data-category={project.category}>
      {/* Outlined numeral: sits behind the poster, peeking out of its left edge. */}
      {number !== undefined && (
        <span aria-hidden="true" className="poster-numeral pointer-events-none absolute -left-8 top-6 z-0 select-none text-[9rem]">
          {number}
        </span>
      )}

      <Link
        href={`/work/${project.slug}`}
        draggable={false}
        className="poster-link relative z-10 block rounded-2xl"
      >
        <div
          className="poster-face relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 text-white"
          style={{ background: posterBackground(tint) }}
        >
          <div className="absolute inset-x-0 top-[16%] mx-auto h-12 w-12 text-white">
            <PosterIcon slug={project.slug} />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.025em]">{project.client}</p>
            <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.14em] text-white/75">{project.caption}<span className="sr-only">, case study</span></p>
          </div>
          <span aria-hidden="true" className="poster-pill absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#121212]">
            View details
          </span>
        </div>
      </Link>

      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <StatusPill status={project.status} />
          <span>{project.year}</span>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs tabular-nums text-fg/90">
            <span className="sr-only">Timeline: </span>
            {timelineLabel(project)}
          </span>
        </div>
        <H className="font-display text-[1.125rem] font-semibold leading-tight">{project.title}</H>
        <p className="line-clamp-2 text-[0.9375rem] text-muted">{project.summary}</p>
        <ProjectLink project={project} />
      </div>
    </article>
  );
}
