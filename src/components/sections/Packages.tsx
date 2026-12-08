/** Packages: 3 tiers, [PRICE] placeholders, the middle tier carries the one red highlight. */
import Link from "next/link";
import { packages } from "@/data/content";
import { bookCallHref } from "@/site.config";
import { ArrowRight } from "@/components/ui/Icons";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeader } from "./SectionHeader";

export function Packages({ index = "06", headingAs = "h2" }: { index?: string; headingAs?: "h1" | "h2" }) {
  return (
    <section id="packages" aria-labelledby="packages-title" className="relative z-10 bg-base py-20 md:py-28">
      <div className="container-grid">
        <SectionHeader
          index={index}
          label="Packages"
          id="packages-title"
          as={headingAs}
          title={
            <>
              Clear scope. <em>Fixed quotes.</em>
            </>
          }
          intro="Start from a package; we tailor it after a free audit and confirm a fixed price before any work begins."
        />
        <ul className="grid gap-5 lg:grid-cols-3">
          {packages.map((p, i) => (
            <li key={p.slug}>
              <FadeIn delay={i * 0.06} className="h-full">
                <article
                  className={`group relative flex h-full flex-col rounded-[16px] border bg-card p-6 transition-[transform,border-color,box-shadow] duration-[400ms] ease-[var(--ease-machined)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(18,18,18,0.35)] motion-reduce:hover:translate-y-0 md:p-8 ${
                    p.featured ? "border-accent/60 hover:border-accent" : "border-line hover:border-muted/50"
                  }`}
                >
                  <p className="spec">{String(i + 1).padStart(2, "0")} / {p.forWho}</p>
                  <h3 className="mt-5 font-display text-2xl">{p.name}</h3>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-semibold tabular-nums">{p.price}</span>
                    <span className="text-sm text-muted">{p.priceNote}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[0.9375rem] text-fg/90">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={bookCallHref} className={`mt-8 justify-center ${p.featured ? "btn-primary" : "btn-ghost"}`}>
                    {p.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
