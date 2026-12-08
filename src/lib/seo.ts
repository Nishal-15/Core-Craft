/**
 * seo.ts: one helper that gives every page a unique title, description,
 * canonical URL, Open Graph and Twitter tags.
 */
import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "@/site.config";

type PageMeta = {
  title: string;
  description: string;
  /** Route path, e.g. "/services/seo". */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
};

export function buildMetadata({ title, description, path, type = "website", publishedTime }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
