/** Article page: summary block first (quotable), then the MDX body. Article JSON-LD. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle, formatDate } from "@/lib/insights";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowRight } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.description, path: `/insights/${a.slug}`, type: "article", publishedTime: a.date });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const { default: Body } = await import(`@/content/insights/${slug}.mdx`);
  const others = articles.filter((x) => x.slug !== slug);

  return (
    <>
      <JsonLd data={articleLd(a)} />
      <article>
        <PageHeader
          label={`Insights · ${a.readingMinutes} min read`}
          crumbs={[
            { name: "Insights", path: "/insights" },
            { name: a.title, path: `/insights/${a.slug}` },
          ]}
          title={a.title}
        >
          <p className="spec mt-8">
            By Core Craft · <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
        </PageHeader>
        <div className="container-grid relative z-10 pb-20">
          <div className="grid-12">
            <div className="col-span-12 lg:col-span-8 lg:col-start-3">
              <aside aria-label="Summary" className="mb-14 rounded-[16px] border border-line bg-card p-7 md:p-9">
                <p className="spec mb-3 text-fg">The short answer</p>
                <p className="text-lg leading-relaxed">{a.summary}</p>
              </aside>
              <div className="prose-cc">
                <Body />
              </div>
            </div>
          </div>
        </div>
      </article>
      {others.length > 0 && (
        <nav aria-label="More insights" className="relative z-10 border-t border-line">
          <div className="container-grid py-16">
            <p className="spec mb-6">Keep reading</p>
            {others.map((o) => (
              <Link key={o.slug} href={`/insights/${o.slug}`} className="group flex items-end justify-between gap-6">
                <span className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">{o.title}</span>
                <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </nav>
      )}
      <FinalCta />
    </>
  );
}
