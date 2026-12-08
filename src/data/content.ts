/**
 * content.ts: packages, process steps, FAQs, and the (hidden) testimonials/stats.
 * Prices and timelines stay as [PLACEHOLDER] until confirmed.
 */

export type Pkg = {
  slug: string;
  name: string;
  forWho: string;
  price: string;
  priceNote: string;
  features: string[];
  /** The one red highlight on the packages screen. */
  featured?: boolean;
  cta: string;
};

export const packages: Pkg[] = [
  {
    slug: "foundation",
    name: "Foundation",
    forWho: "A portfolio or business website",
    price: "[PRICE]",
    priceNote: "one-time",
    features: [
      "Up to [N] custom-designed pages",
      "Responsive build, hand-coded",
      "On-page SEO and structured data",
      "Hosting setup and domain deployment",
      "Contact form with spam protection",
      "Handover walkthrough",
    ],
    cta: "Start with Foundation",
  },
  {
    slug: "commerce",
    name: "Commerce",
    forWho: "An online store that sells",
    price: "[PRICE]",
    priceNote: "one-time",
    features: [
      "Everything in Foundation",
      "Storefront, collection and product pages",
      "Cart and checkout flow",
      "Payment and order-email setup",
      "Product structured data",
      "Store management walkthrough",
    ],
    featured: true,
    cta: "Start with Commerce",
  },
  {
    slug: "visibility",
    name: "Visibility",
    forWho: "SEO + GEO for an existing site",
    price: "[PRICE]",
    priceNote: "per month",
    features: [
      "Technical SEO audit and fixes",
      "Answer-first content updates",
      "Schema and llms.txt",
      "AI visibility checks",
      "Monthly plain-English report",
      "Direct access to both founders",
    ],
    cta: "Start with Visibility",
  },
];

export type Step = { index: string; name: string; title: string; body: string; outputs: string[] };

export const processSteps: Step[] = [
  {
    index: "01",
    name: "Audit",
    title: "We measure what's there.",
    body: "We review your current site (or your competitors', if you are starting fresh): speed, structure, search visibility and how clearly it explains your business. You get a short, prioritised report in plain English.",
    outputs: ["Speed and SEO audit", "Content gaps", "Prioritised plan"],
  },
  {
    index: "02",
    name: "Design",
    title: "We shape it with care.",
    body: "We plan the pages around the questions your customers ask, then design them in your brand. You see real layouts with real copy, not lorem ipsum, and we refine together.",
    outputs: ["Page structure", "Visual design", "Copy direction"],
  },
  {
    index: "03",
    name: "Build",
    title: "We build it by hand.",
    body: "We develop the site with clean, standards-based code, build it to load fast on mobile, and add structured data to every page. Then we deploy it to fast hosting with your domain.",
    outputs: ["Responsive build", "Structured data", "Launch"],
  },
  {
    index: "04",
    name: "Optimise",
    title: "We refine it after launch.",
    body: "Launch is the start. We check real-world speed, search indexing and AI visibility, fix what the data shows, and keep your content sharp.",
    outputs: ["Performance checks", "Search + AI visibility", "Ongoing updates"],
  },
];

export type Faq = { q: string; a: string };

/** Home page FAQs (also marked up as FAQPage). */
export const faqs: Faq[] = [
  {
    q: "What does Core Craft do?",
    a: "We design and build portfolio websites and online stores, and make them visible on Google (SEO) and in AI answers like ChatGPT and Perplexity (GEO). We are a two-founder studio based in Coimbatore, India.",
  },
  {
    q: "Who will I actually work with?",
    a: "The two of us: Nishal R and Srisakthi R. There are no account managers in between. The people you speak to are the people designing and building your site.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the scope. Our packages start at [PRICE] for a portfolio website. After a free audit we give you a fixed quote, so there are no surprises.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A portfolio website typically takes [TIMELINE], and an online store [TIMELINE], depending on content and scope. We confirm a fixed timeline after the audit.",
  },
  {
    q: "What is GEO?",
    a: "GEO (Generative Engine Optimization) is the practice of making your website easy for AI assistants such as ChatGPT, Perplexity and Google's AI answers to understand, trust and cite.",
  },
  {
    q: "What's included in the free site audit?",
    a: "We review your website's speed, structure, search visibility and how clearly it explains your business, then send you a short list of the fixes that matter most. No obligation.",
  },
  {
    q: "Do you only work with businesses in Coimbatore?",
    a: "No. We are based in Coimbatore, Tamil Nadu, and work with small businesses and startups across India and remotely.",
  },
  {
    q: "Can you improve my existing site instead of rebuilding it?",
    a: "Yes. Sometimes targeted fixes are the better investment. The audit tells us which, and we will give you an honest recommendation.",
  },
  {
    q: "Will I own my website?",
    a: "Yes. Your domain, content and website are yours. We set things up in your name and hand everything over at the end of the project.",
  },
  {
    q: "Do you guarantee rankings on Google or mentions in ChatGPT?",
    a: "No one honestly can. We build the technical, structural and content foundations that search engines and AI assistants reward, and we tell you plainly what to expect.",
  },
];

/** Hidden until real content exists (siteConfig.flags.showTestimonials). */
export type Testimonial = { quote: string; name: string; role: string; projectSlug?: string };
export const testimonials: Testimonial[] = [];

/** Hidden until real content exists (siteConfig.flags.showStats). */
export type Stat = { value: string; label: string };
export const stats: Stat[] = [];
