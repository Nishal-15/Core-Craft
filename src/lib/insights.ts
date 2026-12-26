/**
 * insights.ts: registry of MDX articles. Each .mdx file exports `meta`.
 * Add a new article: create src/content/insights/<slug>.mdx and add it here.
 */
import { meta as whatIsGeo } from "@/content/insights/what-is-geo.mdx";
import { meta as seoVsGeo } from "@/content/insights/seo-vs-geo-for-small-businesses.mdx";
import { meta as freelancerOrAgency } from "@/content/insights/freelancer-or-agency-for-your-website.mdx";

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string;
  readingMinutes: number;
  /** One-paragraph answer shown at the top of the article. */
  summary: string;
};

export const articles: ArticleMeta[] = [whatIsGeo, seoVsGeo, freelancerOrAgency].sort((a, b) => (a.date < b.date ? 1 : -1));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
