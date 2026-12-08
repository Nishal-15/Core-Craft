/**
 * jsonld.ts: schema.org builders. All data comes from the typed data files
 * so the structured data can never drift from what the page shows.
 * Note: no `sameAs` until real social profiles exist; no Review schema
 * until real reviews exist.
 */
import { siteConfig, absoluteUrl, activeSocials } from "@/site.config";
import type { Service } from "@/data/services";
import type { Project } from "@/data/projects";
import type { Faq } from "@/data/content";
import type { Testimonial } from "@/data/content";

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    email: siteConfig.email,
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: siteConfig.location.servedAreas,
    founder: siteConfig.founders.map((f) => ({ "@type": "Person", name: f.name })),
    knowsAbout: ["Web design", "Web development", "Ecommerce", "Search engine optimisation", "Generative engine optimisation"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
    ...(activeSocials.length ? { sameAs: activeSocials.map((s) => s.url) } : {}),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function serviceLd(s: Service, path = `/services/${s.slug}`) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.definition,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: siteConfig.location.servedAreas.map((a) => ({ "@type": "Place", name: a })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.name} deliverables`,
      itemListElement: s.deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d },
      })),
    },
  };
}

/** Case study page: the project as a CreativeWork, linked to the Service of its category. */
export function projectLd(p: Project, s: Service | undefined) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(`/work/${p.slug}`)}#work`,
    name: p.title,
    description: p.summary,
    genre: p.category,
    keywords: [...p.tags, ...p.techStack].join(", "),
    dateCreated: p.year.toString(),
    creator: { "@id": ORG_ID },
    ...(p.url ? { url: p.url } : {}),
    ...(s
      ? {
          about: {
            "@type": "Service",
            name: s.name,
            serviceType: s.serviceType,
            provider: { "@id": ORG_ID },
            url: absoluteUrl(`/services/${s.slug}`),
          },
        }
      : {}),
  };
}

export function faqLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleLd(a: { title: string; description: string; slug: string; date: string; updated?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`),
    url: absoluteUrl(`/insights/${a.slug}`),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** Only used once real reviews exist (flags.showTestimonials). */
export function reviewsLd(items: Testimonial[]) {
  return items.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: t.quote,
    author: { "@type": "Person", name: t.name },
    itemReviewed: { "@id": ORG_ID },
  }));
}
