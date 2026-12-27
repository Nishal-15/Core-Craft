/**
 * site.config.ts: the single place for brand facts, contact details,
 * feature flags and social links. Everything here feeds the UI, metadata,
 * JSON-LD and /llms.txt, so change a fact once and it updates everywhere.
 */

import type { ThemeName } from "@/lib/themes";

export type SocialLink = {
  /** Shown to screen readers and in the footer list. */
  label: string;
  /** Leave as an empty string to hide the icon everywhere. */
  url: string;
  icon: "linkedin" | "instagram" | "x" | "github" | "dribbble" | "behance";
};

export const siteConfig = {
  name: "Core Craft",
  legalName: "Core Craft",
  tagline: "Websites and online stores that rank on Google and get cited by AI.",
  description:
    "Core Craft is a freelance web design and development studio. We design user interfaces, build websites, web apps and online stores, and make them visible on Google (SEO) and in AI answers (GEO).",

  /** Canonical origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL before launch. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://corecraftworks.pages.dev").replace(/\/$/, ""),

  email: "contact.corecraftworks@gmail.com",

  /**
   * Mobile number, shown as a tap-to-call link (hero, CTA band, contact page,
   * footer, JSON-LD). Set NEXT_PUBLIC_CONTACT_PHONE, e.g. "+91 98765 43210".
   * Empty = every phone and WhatsApp link is hidden. The same number is used for WhatsApp.
   */
  phone: (process.env.NEXT_PUBLIC_CONTACT_PHONE || "").trim(),

  /**
   * Colour theme: "paper" (warm paper, crimson, black footer + CTA band)
   * or "emerald" (deep green-black, emerald accent). See src/lib/themes.ts.
   */
  theme: "paper" as ThemeName,

  location: {
    country: "India",
    countryCode: "IN",
    servedAreas: ["India", "Remote (worldwide)"],
  },

  /**
   * Cal.com booking. Set to "username/event-slug" to switch on the embed.
   * While empty, every "Book a call" button scrolls to the contact section.
   */
  cal: { link: "" },

  /**
   * Real Lighthouse results for THIS site, measured on production.
   * Leave null until measured: the UI then shows our budget as a target,
   * never as an achieved result.
   */
  lighthouse: {
    lcpSeconds: null as number | null,
    cls: null as number | null,
    performanceScore: null as number | null,
  },

  /** Sections that are built but hidden until real content exists. */
  flags: {
    showTestimonials: false,
    showStats: false,
  },

  /**
   * Footer social icons. Empty url = hidden. LinkedIn and Instagram
   * stay empty until the profiles exist. (WhatsApp uses the phone number above.)
   */
  social: [
    { label: "LinkedIn", url: "", icon: "linkedin" },
    { label: "Instagram", url: "", icon: "instagram" },
  ] satisfies SocialLink[],

  nav: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "Packages", href: "/#packages" },
    { label: "About", href: "/#about" },
    { label: "Insights", href: "/#insights" },
  ],
} as const;

/** Social links that actually have a URL. */
export const activeSocials = (siteConfig.social as readonly SocialLink[]).filter((s) => s.url.trim() !== "");

/** Where every "Book a call" button points. */
export const bookCallHref = siteConfig.cal.link ? "/#book" : "/#contact";

/** tel: link for the phone number (digits and a leading +), or "" when unset. */
export const phoneHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}` : "";

/** WhatsApp chat link from the same number (a 10-digit number is treated as Indian, +91). */
const waDigits = siteConfig.phone.replace(/\D/g, "");
/** Message prefilled in the visitor's WhatsApp chat box (they can edit it before sending). */
export const whatsappMessage =
  "Hi Core Craft, I found you through your website and I'd like to discuss a project for my business. Could you share the next steps?";
export const whatsappHref = waDigits
  ? `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}?text=${encodeURIComponent(whatsappMessage)}`
  : "";

/** Absolute URL helper for metadata and JSON-LD. */
export const absoluteUrl = (path = "/") => `${siteConfig.url}${path === "/" ? "" : path}`;
