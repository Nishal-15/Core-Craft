/**
 * content.ts: packages, process steps, FAQs, and the (hidden) testimonials/stats.
 * Prices are quoted per project; never publish a figure that is not confirmed.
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
    price: "Custom quote",
    priceNote: "one-time",
    features: [
      "Custom-designed pages",
      "Responsive, custom-built pages",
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
    price: "Custom quote",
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
    price: "Custom quote",
    priceNote: "monthly",
    features: [
      "Technical SEO audit and fixes",
      "Answer-first content updates",
      "Schema and llms.txt",
      "AI visibility checks",
      "Monthly plain-English report",
      "Direct access to the people doing the work",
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
    body: "We plan the pages around the questions your customers ask, then design them in your brand. You review real layouts with real copy, and we refine them together.",
    outputs: ["Page structure", "Visual design", "Copy direction"],
  },
  {
    index: "03",
    name: "Build",
    title: "We custom-build it.",
    body: "We develop the site with clean, standards-based code, build it to load fast on mobile, and add structured data to every page. Then we deploy it to fast hosting with your domain.",
    outputs: ["Responsive build", "Structured data", "Launch"],
  },
  {
    index: "04",
    name: "Optimise",
    title: "We refine it after launch.",
    body: "Launch is the start. We check real-world speed, search indexing and AI visibility, fix what the data shows, and keep your content current.",
    outputs: ["Performance checks", "Search + AI visibility", "Ongoing updates"],
  },
];

export type Faq = { q: string; a: string };

/** Home page FAQs (also marked up as FAQPage). */
export const faqs: Faq[] = [
  {
    q: "What does Core Craft do?",
    a: "We are a web design and development studio. We design and build custom websites, full-stack web apps and online stores, handle UI/UX design and ongoing maintenance, and make them visible on Google (SEO) and in AI answers like ChatGPT and Perplexity (GEO).",
  },
  {
    q: "Are you a freelancer or an agency?",
    a: "Core Craft is a small freelance web design and development studio. You get the direct contact and flexibility of hiring freelancers, with the defined process of an agency: a written scope, a fixed quote and clear milestones.",
  },
  {
    q: "Can I hire you for a one-off project or ongoing work?",
    a: "Both. You can hire us for a single project, such as a new website, web app or redesign, or for ongoing maintenance, updates and SEO after launch.",
  },
  {
    q: "Who will I actually work with?",
    a: "The people you speak to are the people designing and building your site. There are no account managers in between.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the scope. After a free audit we give you a fixed quote, so there are no surprises.",
  },
  {
    q: "How long does it take to build a website?",
    a: "It depends on content and scope. We confirm the timeline in writing with your quote.",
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
    q: "Do you work with clients outside India?",
    a: "Yes. We work with businesses across India and with international clients, remotely.",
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
    a: "No. Rankings and AI mentions are decided by the platforms, so they cannot be guaranteed. We build the technical, structural and content foundations they reward, and we tell you plainly what to expect.",
  },
];

/** Hidden until real content exists (siteConfig.flags.showTestimonials). */
export type Testimonial = { quote: string; name: string; role: string; projectSlug?: string };
export const testimonials: Testimonial[] = [];

/** Hidden until real content exists (siteConfig.flags.showStats). */
export type Stat = { value: string; label: string };
export const stats: Stat[] = [];
