/**
 * Service page: answer-first structure for SEO/GEO.
 * Definition → "At a glance" summary block → question-style sections →
 * deliverables → proof (related projects, or this site) → FAQs.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { serviceLd, faqLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Faq } from "@/components/sections/Faq";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { DrawLine } from "@/components/motion/DrawLine";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookCallButton, CallButton } from "@/components/ui/Buttons";
import { ArrowRight } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = projects.filter((p) => p.serviceSlug === s.slug || p.alsoServices?.includes(s.slug));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={[serviceLd(s), faqLd(s.faqs)]} />
      <PageHeader
        crumbs={[
          { name: "Services", path: "/#services" },
          { name: s.name, path: `/services/${s.slug}` },
        ]}
        title={s.name}
        intro={<p>{s.definition}</p>}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <BookCallButton />
          <CallButton />
        </div>
      </PageHeader>

      {/* Summary block: quotable facts at the top of the page */}
      <section aria-labelledby="glance-title" className="relative z-10 pb-20">
        <div className="container-grid">
          <div className="rounded-[16px] border border-line bg-card p-6 md:p-8">
            <h2 id="glance-title" className="spec mb-6 text-fg">At a glance</h2>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {s.summary.map((r) => (
                <div key={r.label} className="border-t border-line pt-4">
                  <dt className="spec">{r.label}</dt>
                  <dd className="mt-2 text-lg leading-snug">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Question-style sections */}
      <section aria-label={`About ${s.name}`} className="relative z-10 pb-20">
        <div className="container-grid space-y-12 md:space-y-16">
          {s.sections.map((sec) => (
            <FadeIn key={sec.q}>
              <DrawLine />
              <div className="mt-6 max-w-3xl">
                <h2 className="text-[length:var(--text-display-sm)]">{sec.q}</h2>
                <div className="mt-4 space-y-4 text-lg text-fg/85">
                  {sec.a.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Deliverables */}
      <section aria-labelledby="deliverables-title" className="relative z-10 pb-16 md:pb-20">
        <div className="container-grid">
          <DrawLine />
          <div className="mt-6 max-w-4xl">
            <h2 id="deliverables-title" className="text-[length:var(--text-display-sm)]">
              What&apos;s included?
            </h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-4 border-b border-line py-4">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-muted" />
                  <span className="text-lg">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section aria-labelledby="proof-title" className="relative z-10 pb-16 md:pb-20">
        <div className="container-grid">
          <DrawLine />
          <div className="mt-6 mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="proof-title" className="text-[length:var(--text-display-sm)]">
              {related.length ? "Where have we done this?" : "Where can you see this working?"}
            </h2>
          </div>
          {related.length ? (
            <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectPoster project={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[16px] border border-line bg-card p-6 md:p-8">
              <p className="max-w-2xl text-lg text-fg/85">
                Right here. This website is our own live example, built with a clear structure, fast loading and headings written as the questions people ask. We only publish results we can verify.
              </p>
            </div>
          )}
        </div>
      </section>

      <Faq items={s.faqs} title={<>{s.name}: <em>common questions</em></>} />

      {/* Internal links to the other services */}
      <nav aria-label="Other services" className="relative z-10 pb-20">
        <div className="container-grid">
          <h2 className="mb-6 text-[length:var(--text-display-sm)]">Other services</h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between rounded-[16px] border border-line bg-card px-6 py-5 hover:border-muted/50">
                  <span className="font-display text-2xl font-semibold">{o.name}</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <FinalCta />
    </>
  );
}
