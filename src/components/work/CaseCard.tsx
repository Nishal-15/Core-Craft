/**
 * Case-study page pieces: banner, meta row, spec list and primary action.
 * (The list/gallery cards live in ProjectPoster.tsx.)
 */
import type { Project } from "@/data/projects";
import { timelineLabel } from "@/data/projects";
import { ExternalButton } from "@/components/ui/Buttons";
import { ClipImage } from "@/components/motion/ClipImage";
import { palette } from "@/lib/themes";

export function StatusPill({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-fg">
      <span aria-hidden="true" className={`dot ${status === "Live" ? "bg-live" : "bg-ongoing"}`} />
      {status}
    </span>
  );
}

export function CaseBanner({ project, headingLevel = "p" }: { project: Project; headingLevel?: "p" | "h1" }) {
  const Tag = headingLevel;
  return (
    <ClipImage className="relative overflow-hidden">
      <div
        data-banner
        className="relative flex h-[clamp(200px,26vw,340px)] flex-col items-center justify-center px-6 text-center"
        style={{ background: `linear-gradient(180deg, ${palette.tints[project.slug] ?? palette.line} 0%, color-mix(in srgb, ${palette.tints[project.slug] ?? palette.line} 35%, var(--c-card)) 55%, var(--c-card) 100%)` }}
      >
        <Tag data-banner-name className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.03em] text-fg">
          {project.client}
        </Tag>
        <p className="spec mt-4 text-fg/80">{project.caption}</p>
      </div>
    </ClipImage>
  );
}

export function CaseMetaRow({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
      <StatusPill status={project.status} />
      <span aria-hidden="true">·</span>
      <span>{project.year}</span>
      <span className="rounded-full border border-line px-3 py-1 text-[0.8125rem] tabular-nums text-fg/90">
        <span className="sr-only">Timeline: </span>
        {timelineLabel(project)}
      </span>
    </div>
  );
}

export function CaseSpecList({ project }: { project: Project }) {
  const rows = [
    { label: "Tech stack", value: project.techStack.join(", ") },
    { label: "Category", value: project.category },
    { label: "Timeline", value: timelineLabel(project) },
  ];
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-[0.9375rem]">
          <dt className="text-muted">{r.label}</dt>
          <dd className="text-fg">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CasePrimaryAction({ project }: { project: Project }) {
  if (project.url && project.urlLabel) return <ExternalButton href={project.url}>{project.urlLabel}</ExternalButton>;
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[0.9375rem]">
      <span aria-hidden="true" className="dot bg-ongoing" />
      {project.statusNote ?? "In progress"}
    </span>
  );
}
