/**
 * projects.ts: our three live client projects.
 * Facts only. No invented metrics: results stay empty until they can be verified.
 * Feeds: home gallery, case study pages, JSON-LD, llms.txt.
 */

import type { Service } from "./services";

export type ProjectCategory = "Portfolio" | "E-commerce";
export type ProjectStatus = "Live" | "Ongoing";

export type Project = {
  slug: string;
  client: string;
  /** Short title used in the left column of the card. */
  title: string;
  caption: string;
  /** Home-page screenshot in /public/work (1440 × 720). */
  image: string;
  imageAlt: string;
  category: ProjectCategory;
  /** Which service page this project belongs to. */
  serviceSlug: "websites" | "ecommerce";
  /** Other services this project also demonstrates. */
  alsoServices?: Service["slug"][];
  status: ProjectStatus;
  year: number;
  timeline: { start: string; end: string };
  techStack: string[];
  tags: string[];
  summary: string;
  /** Longer copy for the case study page. Plain facts from the brief. */
  scope: string[];
  url?: string;
  urlLabel?: string;
  /** Label shown instead of a button when there is no public link. */
  statusNote?: string;
  /** Results we can verify. Empty until real numbers exist. */
  results: string[];
};

export const projects: Project[] = [
  {
    slug: "drkc",
    client: "DRKC",
    alsoServices: ["ui-ux-design"],
    title: "DRKC Website",
    caption: "Client · Portfolio",
    image: "/work/drkc.webp",
    imageAlt: "Home page of the DRKC website",
    category: "Portfolio",
    serviceSlug: "websites",
    status: "Live",
    year: 2026,
    timeline: { start: "03/2026", end: "05/2026" },
    techStack: ["UI Development", "Hosting", "Domain Deployment"],
    tags: ["Client Work", "Web", "Deployment"],
    summary:
      "We refined the interface, delivered the client's requested updates, and managed hosting and domain deployment for a live production website.",
    scope: [
      "Refined existing UI components on a site that was already live, without taking it offline.",
      "Worked through the client's list of requirement-based corrections and shipped them to production.",
      "Managed hosting and domain deployment so the site stays reachable at drkc.org.",
    ],
    url: "https://drkc.org",
    urlLabel: "Visit drkc.org",
    results: [],
  },
  {
    slug: "lift-arc",
    client: "Lift Arc",
    alsoServices: ["ui-ux-design"],
    title: "Lift Arc Industries",
    caption: "Client · Portfolio",
    image: "/work/lift-arc.webp",
    imageAlt: "Home page of the Lift Arc Industries website",
    category: "Portfolio",
    serviceSlug: "websites",
    status: "Live",
    year: 2026,
    timeline: { start: "11/2026", end: "12/2026" },
    techStack: ["Website Redesign", "UI Development", "Vercel Deployment"],
    tags: ["Client Work", "Redesign", "Deployment"],
    summary:
      "A website redesign for an industrial welding and fabrication company. We rebuilt the interface from the ground up and deployed it on Vercel, giving the business a clear, modern home online.",
    scope: [
      "Redesigned the website for an industrial welding and fabrication business.",
      "Developed the new interface as a responsive site.",
      "Deployed the site on Vercel at liftarc.vercel.app.",
    ],
    url: "https://liftarc.vercel.app/",
    urlLabel: "Visit liftarc.vercel.app",
    results: [],
  },
  {
    slug: "ahankara-studios",
    client: "Ahankara",
    title: "Ahankara Studios",
    caption: "Client · E-commerce",
    image: "/work/ahankara-studios.webp",
    imageAlt: "Home page of the Ahankara Studios website",
    category: "E-commerce",
    serviceSlug: "ecommerce",
    status: "Live",
    year: 2026,
    timeline: { start: "09/2026", end: "Present" },
    techStack: ["Responsive Design", "E-Commerce", "Modern UI"],
    tags: ["E-Commerce", "Client Work", "UI Design"],
    summary:
      "A responsive e-commerce website with intuitive navigation, modern UI design and a seamless online shopping experience across all devices.",
    scope: [
      "Designed a modern storefront interface with navigation that keeps shoppers oriented.",
      "Built responsive layouts so browsing and checkout work on every screen size.",
      "Shaped a shopping flow that feels seamless from product page to purchase.",
    ],
    url: "https://ahankarastudio.com/",
    urlLabel: "Visit ahankarastudio.com",
    results: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const timelineLabel = (p: Project) => `${p.timeline.start} – ${p.timeline.end}`;
