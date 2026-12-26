/** Insights: one card per article, linking to the article page. */
import Link from "next/link";
import { articles, formatDate } from "@/lib/insights";
import { ArrowRight } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

export function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          id="insights-title"
          title={
            <>
              Notes on being <em>found.</em>
            </>
          }
          intro="Short, plain-English guides on websites, SEO and GEO, written for business owners."
        />
        <ul className="grid max-w-5xl gap-4 md:grid-cols-2 md:gap-5">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="group flex h-full flex-col rounded-[16px] border border-line bg-card p-6 transition-colors duration-[400ms] hover:border-muted/60">
                <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)]">{a.title}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] text-muted">{a.description}</p>
                <p className="mt-5 flex items-center justify-between gap-4 text-sm text-muted">
                  <span>
                    <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min read
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-fg transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
