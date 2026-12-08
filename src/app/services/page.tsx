import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { serviceLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { DrawLine } from "@/components/motion/DrawLine";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowRight } from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Services: Websites, Ecommerce, SEO & GEO",
  description:
    "What Core Craft does: portfolio websites, ecommerce stores, SEO and GEO (Generative Engine Optimization) for small businesses and startups in Coimbatore and across India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={services.map((s) => serviceLd(s))} />
      <PageHeader
        label="Services"
        crumbs={[{ name: "Services", path: "/services" }]}
        title={
          <>
            What do we <em className="italic">build?</em>
          </>
        }
        intro={
          <p>
            <strong className="font-medium text-fg">In short:</strong> we design and build websites and online stores, then make them visible on Google (SEO) and in AI answers (GEO). Four services, one standard of craft.
          </p>
        }
      />
      <section aria-label="All services" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <ul>
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <FadeIn>
                  <Link href={`/services/${s.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:items-center md:gap-8 md:py-14">
                    <span className="spec md:col-span-2">{s.index} / Service</span>
                    <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] transition-transform duration-[800ms] ease-[var(--ease-machined)] group-hover:translate-x-3 md:col-span-5">
                      {s.name}
                    </h2>
                    <p className="text-muted md:col-span-4">{s.definition}</p>
                    <span className="hidden h-12 w-12 items-center justify-center justify-self-end rounded-full border border-line transition-colors group-hover:border-fg md:col-span-1 md:inline-flex">
                      <ArrowRight />
                    </span>
                  </Link>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
