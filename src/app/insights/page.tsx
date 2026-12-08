import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { articles, formatDate } from "@/lib/insights";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { DrawLine } from "@/components/motion/DrawLine";
import { ArrowRight } from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Insights: SEO, GEO & Websites for Small Businesses",
  description: "Plain-English guides from Core Craft on websites, SEO and GEO (getting cited by AI assistants) for small businesses and startups.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        label="Insights"
        crumbs={[{ name: "Insights", path: "/insights" }]}
        title={
          <>
            Notes on being <em className="italic">found.</em>
          </>
        }
        intro={<p>Short, plain-English guides on websites, SEO and GEO. Written by the two of us, for business owners.</p>}
      />
      <section aria-label="Articles" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <ul>
            {articles.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Link href={`/insights/${a.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                  <p className="spec md:col-span-3">
                    <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min
                  </p>
                  <div className="md:col-span-8">
                    <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] transition-transform duration-[800ms] ease-[var(--ease-machined)] group-hover:translate-x-2">
                      {a.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-muted">{a.description}</p>
                  </div>
                  <span className="hidden h-12 w-12 items-center justify-center justify-self-end rounded-full border border-line group-hover:border-fg md:col-span-1 md:inline-flex">
                    <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
