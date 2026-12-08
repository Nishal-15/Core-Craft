/**
 * Testimonials and Stats: built, but hidden until real content exists.
 * Switch on via siteConfig.flags.showTestimonials / showStats AND add data
 * in src/data/content.ts. With no data they render nothing even if flagged.
 */
import { siteConfig } from "@/site.config";
import { testimonials, stats } from "@/data/content";
import { JsonLd } from "@/components/ui/JsonLd";
import { reviewsLd } from "@/lib/jsonld";
import { SectionHeader } from "./SectionHeader";

export function Testimonials() {
  if (!siteConfig.flags.showTestimonials || testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="relative z-10 bg-base py-20 md:py-28">
      <JsonLd data={reviewsLd(testimonials)} />
      <div className="container-grid">
        <SectionHeader index="—" label="Clients" id="testimonials-title" title={<>In their <em>words.</em></>} />
        <ul className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} className="rounded-[16px] border border-line bg-card p-8">
              <figure>
                <blockquote className="font-display text-2xl font-medium leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-sm text-muted">
                  {t.name}, {t.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Stats() {
  if (!siteConfig.flags.showStats || stats.length === 0) return null;
  return (
    <section aria-label="Studio in numbers" className="relative z-10 border-y border-line bg-base py-16">
      <dl className="container-grid grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="spec">{s.label}</dt>
            <dd className="mt-2 font-display text-5xl font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
