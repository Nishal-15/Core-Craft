/**
 * Fundamentals: a compact strip of four things every site ships with.
 * Replaces the old "core" showpiece. Server component; items fade in with a small stagger.
 */
import type { ReactNode } from "react";
import { siteConfig } from "@/site.config";
import { FadeIn } from "@/components/motion/FadeIn";
import { STAGGER } from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

/** Shared 28px line-icon frame. */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-accent" aria-hidden="true">
    {children}
  </svg>
);

const lcp = siteConfig.lighthouse.lcpSeconds;
/** Honest speed line: a measured number only once one exists, otherwise our budget. */
const speedText = lcp ? `LCP ${lcp}s, measured on this site.` : "Built to a budget: LCP under 2.0s, CLS under 0.05.";

const items: { label: string; text: string; icon: ReactNode }[] = [
  {
    label: "Structure",
    text: "Semantic HTML, clean URLs and schema on every page.",
    icon: (
      <Icon>
        <path d="M12 3 3 8l9 5 9-5-9-5z" />
        <path d="m3 13 9 5 9-5" />
      </Icon>
    ),
  },
  {
    label: "Speed",
    text: speedText,
    icon: (
      <Icon>
        <path d="M13 3 5 13h6l-1 8 8-10h-6l1-8z" />
      </Icon>
    ),
  },
  {
    label: "Search",
    text: "Titles, sitemaps and answers Google and AI assistants can quote.",
    icon: (
      <Icon>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </Icon>
    ),
  },
  {
    label: "Craft",
    text: "Every detail finished by the people who designed it.",
    icon: (
      <Icon>
        <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z" />
        <path d="m14.5 6.5 3 3" />
      </Icon>
    ),
  },
];

export function Fundamentals({ index = "04" }: { index?: string }) {
  return (
    <section id="fundamentals" aria-labelledby="fundamentals-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          index={index}
          label="Fundamentals"
          id="fundamentals-title"
          title={
            <>
              Every site ships with <em className="italic">strong fundamentals.</em>
            </>
          }
        />
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <li key={it.label}>
              <FadeIn delay={i * STAGGER}>
                {it.icon}
                <p className="spec mt-4 text-fg">{String(i + 1).padStart(2, "0")} / {it.label}</p>
                <p className="mt-2 text-[0.9375rem] text-muted">{it.text}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
