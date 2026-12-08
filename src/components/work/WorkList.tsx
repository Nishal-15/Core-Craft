"use client";
/**
 * WorkList: All / Portfolio / E-commerce filter and poster grid.
 * Without JS every card is shown (filter buttons simply do nothing).
 */
import { useState } from "react";
import { AnimatePresence, LazyMotion, m } from "motion/react";
import { loadMotionFeatures } from "@/lib/motionFeatures";
import type { Project } from "@/data/projects";
import { projectCategories } from "@/data/projects";
import { EASE_BEZIER, DURATION } from "@/lib/motion";
import { ProjectPoster } from "./ProjectPoster";

type Filter = (typeof projectCategories)[number];

export function WorkList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap gap-2">
        {projectCategories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const active = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-[0.9375rem] transition-colors duration-[400ms] ${
                active ? "border-fg bg-fg text-base" : "border-line text-fg hover:border-muted"
              }`}
            >
              {c}
              <span className={`tabular-nums ${active ? "text-base/70" : "text-muted"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <m.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: DURATION.sm, ease: EASE_BEZIER }}
            >
              <ProjectPoster project={p} headingLevel={2} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </LazyMotion>
  );
}
