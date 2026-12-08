/**
 * Process: 4 steps (Audit, Design, Build, Optimise). Compact and unpinned.
 *  - Desktop (lg): four columns under a horizontal track; a fill line scrubs across
 *    it as the section scrolls and the step nodes light up (see ProcessDriver).
 *  - Mobile: a vertical list with a vertical line.
 * Without JS everything is readable; the fill simply stays empty.
 */
import { processSteps } from "@/data/content";
import { SectionHeader } from "./SectionHeader";
import { ProcessDriver } from "./ProcessDriver";

export function ProcessSteps({ index = "05", headingAs = "h2" }: { index?: string; headingAs?: "h1" | "h2" }) {
  return (
    <section id="process" aria-labelledby="process-title" className="relative z-10 bg-base py-20 md:py-28">
      <ProcessDriver />
      <div className="container-grid">
        <SectionHeader
          index={index}
          label="Process"
          id="process-title"
          as={headingAs}
          title={
            <>
              Audit. Design. Build. <em className="italic">Optimise.</em>
            </>
          }
        />

        <div className="relative">
          {/* Desktop track: 1px line + scrubbed fill (scaleX from the left). */}
          <div aria-hidden="true" className="relative mb-8 hidden h-px bg-line lg:block">
            <span data-process-fill className="absolute inset-0 origin-left bg-fg" />
            {processSteps.map((s, i) => (
              <span
                key={s.index}
                data-process-node
                className="absolute top-1/2 h-[0.9375rem] w-[0.9375rem] -translate-y-1/2 rounded-full border border-fg bg-base"
                style={{ left: `calc(${i} * (25% + 0.5rem))` }}
              />
            ))}
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {/* Mobile vertical line */}
            <span aria-hidden="true" className="absolute bottom-0 left-[0.4375rem] top-0 w-px bg-line lg:hidden" />
            {processSteps.map((s) => (
              <li key={s.index} data-process-step className="relative pl-10 lg:pl-0">
                {/* Mobile node (the desktop nodes sit on the track above) */}
                <span aria-hidden="true" className="absolute left-0 top-1 h-[0.9375rem] w-[0.9375rem] rounded-full border border-fg bg-base lg:hidden" />
                <p className="spec">
                  {s.index} / {s.name}
                </p>
                <h3 className="mt-3 font-display text-[1.375rem] leading-tight">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{s.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${s.name} outputs`}>
                  {s.outputs.map((o) => (
                    <li key={o} className="rounded-full border border-line px-3 py-1 text-[0.8125rem] text-fg/90">
                      {o}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
