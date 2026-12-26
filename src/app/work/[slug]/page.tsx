/** Case study page: same template as the card, expanded. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { projectLd, breadcrumbLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { CaseBanner, CaseMetaRow, CaseSpecList, CasePrimaryAction } from "@/components/work/CaseCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { DrawLine } from "@/components/motion/DrawLine";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title}: ${p.category} Case Study`,
    description: `${p.summary.split(". ")[0].replace(/\.$/, "")}. ${p.category === "E-commerce" ? "An" : "A"} ${p.category.toLowerCase()} project by Core Craft, ${p.year}.`,
    path: `/work/${p.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const service = getService(p.serviceSlug);
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <JsonLd
        data={[
          projectLd(p, service),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/#work" },
            { name: p.title, path: `/work/${p.slug}` },
          ]),
        ]}
      />
      <article className="relative z-10 pt-24 md:pt-28">
        <div className="container-grid">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="spec flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-fg">Home</Link> <span aria-hidden="true">/</span></li>
              <li><Link href="/#work" className="hover:text-fg">Work</Link> <span aria-hidden="true">/</span></li>
              <li aria-current="page" className="text-fg">{p.title}</li>
            </ol>
          </nav>
          <div className="overflow-hidden rounded-[16px] border border-line bg-card">
            <CaseBanner project={p} />
            <div className="space-y-8 p-6 md:p-10">
              <CaseMetaRow project={p} />
              <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-12">
                <div>
                  <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)]">{p.title}</h2>
                  <p className="mt-4 max-w-xl text-base text-fg/85 md:text-lg">{p.summary}</p>
                  <div className="mt-8">
                    <CasePrimaryAction project={p} />
                  </div>
                </div>
                <div className="self-end">
                  <CaseSpecList project={p} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section aria-labelledby="scope-title" className="py-16 md:py-20">
          <div className="container-grid">
            <DrawLine />
            <div className="mt-6 max-w-3xl">
              <h2 id="scope-title" className="text-[length:var(--text-display-sm)]">What did we do?</h2>
              <ul className="mt-6">
                {p.scope.map((s) => (
                  <li key={s} className="border-b border-line">
                    <FadeIn className="flex gap-4 py-4">
                      <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-muted" />
                      <span className="text-lg">{s}</span>
                    </FadeIn>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-fg/90">{t}</li>
                ))}
              </ul>
            </div>

            {p.results.length > 0 && (
              <>
                <DrawLine className="mt-14" />
                <div className="mt-6 max-w-3xl">
                  <h2 className="text-[length:var(--text-display-sm)]">What changed?</h2>
                  <ul className="mt-6 space-y-3 text-lg">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              </>
            )}

            {service && (
              <>
                <DrawLine className="mt-14" />
                <div className="mt-6 max-w-xl">
                  <Link href={`/services/${service.slug}`} className="group inline-flex items-center gap-4 font-display text-[length:var(--text-display-sm)]">
                    {service.name}
                    <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-3 text-muted">{service.definition}</p>
                </div>
              </>
            )}
          </div>
        </section>

        <nav aria-label="Next project" className="border-t border-line">
          <Link href={`/work/${next.slug}`} className="container-grid group flex items-end justify-between gap-6 py-16 md:py-24">
            <span>
              <span className="block text-sm text-muted">Next project</span>
              <span className="mt-3 block font-display text-[length:var(--text-display-md)] transition-transform duration-[800ms] ease-[var(--ease-machined)] group-hover:translate-x-3">
                {next.title}
              </span>
            </span>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line group-hover:border-fg">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </nav>
      </article>
      <FinalCta />
    </>
  );
}
