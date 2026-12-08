/**
 * services.ts: the four services. Copy is written to be quotable:
 * a one-sentence definition, a summary block, and question-style headings.
 * Feeds: home cards, /services, /services/[slug], Service JSON-LD, llms.txt.
 */

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: "websites" | "ecommerce" | "seo" | "geo";
  index: string;
  name: string;
  /** Short label for cards and the marquee. */
  short: string;
  /** schema.org serviceType. */
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line card description. */
  card: string;
  /** Quotable one-sentence definition shown first on the page. */
  definition: string;
  /** "At a glance" summary block at the top of the page. */
  summary: { label: string; value: string }[];
  /** Body sections; headings are phrased as questions. */
  sections: { q: string; a: string[] }[];
  deliverables: string[];
  faqs: ServiceFaq[];
  /** Which project category proves this service (if any). */
  projectCategory?: "Portfolio" | "E-commerce";
};

export const services: Service[] = [
  {
    slug: "websites",
    index: "01",
    name: "Portfolio Websites",
    short: "Portfolio websites",
    serviceType: "Website design and development",
    metaTitle: "Portfolio Website Design & Development in Coimbatore",
    metaDescription:
      "Fast, hand-built portfolio and business websites for small businesses and startups in Coimbatore and across India. Designed, built and deployed by Core Craft.",
    card: "Business and portfolio sites, designed and hand-built to load fast and read clearly.",
    definition:
      "A portfolio website is the home base for your business online: it explains what you do, shows proof of your work, and turns visitors into enquiries.",
    summary: [
      { label: "What it is", value: "A custom-designed business or portfolio website" },
      { label: "Who it's for", value: "Small businesses, studios, consultants and startups" },
      { label: "What you get", value: "Design, development, SEO foundations, hosting setup" },
      { label: "Built with", value: "Modern, standards-based code on fast global hosting" },
    ],
    sections: [
      {
        q: "What makes a good business website?",
        a: [
          "A good business website answers three questions within seconds: what you do, who it is for, and what the visitor should do next. Everything else (motion, imagery, detail) supports those answers rather than competing with them.",
          "Underneath, it needs strong fundamentals: fast loading on mobile, clean structure that search engines can read, and content that is easy to update.",
        ],
      },
      {
        q: "How do we build it?",
        a: [
          "We start with an audit of what you have today and what your customers search for. Then we design the pages in your brand, build them by hand (no bloated page-builder themes) and deploy to fast hosting with your domain connected.",
          "You work directly with the two of us the whole way through. The people you talk to are the people writing the code.",
        ],
      },
      {
        q: "Will it be ready for Google and AI search?",
        a: [
          "Yes. Every site we build ships with the SEO and GEO foundations in place: unique titles and descriptions, structured data, a sitemap, fast performance, and content written as clear answers that search engines and AI assistants can quote.",
        ],
      },
    ],
    deliverables: [
      "Page structure and content plan",
      "Custom visual design in your brand",
      "Responsive build for mobile, tablet and desktop",
      "On-page SEO and structured data",
      "Hosting setup and domain deployment",
      "Handover walkthrough",
    ],
    faqs: [
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We can refine what you have or rebuild it entirely. We decide together after the free audit, based on what will serve your customers best.",
      },
      {
        q: "Do you write the content?",
        a: "We help shape and edit it so every page reads clearly and answers real questions. You bring the knowledge of your business; we turn it into web copy.",
      },
      {
        q: "Will I be able to update the site?",
        a: "Yes. We walk you through how updates work at handover, and we are available for changes after launch.",
      },
    ],
    projectCategory: "Portfolio",
  },
  {
    slug: "ecommerce",
    index: "02",
    name: "Ecommerce Stores",
    short: "Ecommerce stores",
    serviceType: "Ecommerce website design and development",
    metaTitle: "Ecommerce Website Development for Small Businesses",
    metaDescription:
      "Responsive online stores with clear navigation and a smooth checkout, designed and built by Core Craft for small businesses in Coimbatore and across India.",
    card: "Online stores with clear navigation and a checkout that works on every screen.",
    definition:
      "An ecommerce store is a website where customers can browse your products and buy them online, on any device, without needing to call or message you.",
    summary: [
      { label: "What it is", value: "A custom online store for your products" },
      { label: "Who it's for", value: "Brands and small businesses selling online" },
      { label: "What you get", value: "Store design, product pages, cart and checkout flow" },
      { label: "Focus", value: "Navigation, mobile shopping and product discoverability" },
    ],
    sections: [
      {
        q: "What does a good online store need?",
        a: [
          "Shoppers need to find the right product quickly, trust what they see, and check out without friction. That means clear categories, honest product pages with good imagery, and a checkout that works just as well on a phone as on a laptop.",
        ],
      },
      {
        q: "How is a store different from a regular website?",
        a: [
          "A store carries more moving parts: products, variants, stock, cart, payments and order emails. We plan those flows first, then design around them, so the store stays simple for your customers and manageable for you.",
        ],
      },
      {
        q: "Can people find my products on Google?",
        a: [
          "We build product and category pages with search in mind: descriptive titles, product structured data, fast pages and clean URLs, so each product has a fair chance to appear in search results and AI shopping answers.",
        ],
      },
    ],
    deliverables: [
      "Store structure and category plan",
      "Storefront, product and collection page design",
      "Responsive cart and checkout flow",
      "Product structured data and on-page SEO",
      "Payment and order-email setup with your provider",
      "Launch and handover",
    ],
    faqs: [
      {
        q: "Which payment providers can you connect?",
        a: "We work with the provider that suits your business and region. We confirm the options during the audit, based on how and where you sell.",
      },
      {
        q: "Can I add products myself?",
        a: "Yes. We set the store up so you can add and edit products, prices and stock without touching code.",
      },
      {
        q: "Do you build stores for brands outside Coimbatore?",
        a: "Yes. We are based in Coimbatore and work with clients across India and remotely.",
      },
    ],
    projectCategory: "E-commerce",
  },
  {
    slug: "seo",
    index: "03",
    name: "SEO",
    short: "SEO",
    serviceType: "Search engine optimisation",
    metaTitle: "SEO Services for Small Businesses: Technical & On-Page",
    metaDescription:
      "Technical and on-page SEO from Core Craft: site speed, structure, structured data and content that answers real searches. For small businesses across India.",
    card: "Technical and on-page SEO that helps the right customers find you on Google.",
    definition:
      "SEO (search engine optimisation) is the work of making your website easy for search engines to understand and worth showing to people searching for what you offer.",
    summary: [
      { label: "What it is", value: "Technical, on-page and content SEO" },
      { label: "Who it's for", value: "Businesses that want more customers from Google" },
      { label: "What you get", value: "Audit, fixes, structured data and a content plan" },
      { label: "Proof", value: "This website is built with the same practices" },
    ],
    sections: [
      {
        q: "What does SEO actually involve?",
        a: [
          "Three layers. Technical: the site loads fast, is crawlable and has no broken signals. On-page: each page has a clear topic, title, description and headings. Content: pages that genuinely answer what your customers are searching for.",
        ],
      },
      {
        q: "Where do we start?",
        a: [
          "With an audit. We review your site's speed, structure, indexing and content, then give you a short, prioritised list of fixes, ordered by what will make the biggest difference first.",
        ],
      },
      {
        q: "How do we show our SEO work?",
        a: [
          "We do not publish client SEO numbers we cannot stand behind. Instead, this website is our live demo: semantic HTML, structured data on every page, a sitemap, fast loading and content written as clear answers. Inspect it and judge for yourself.",
        ],
      },
    ],
    deliverables: [
      "Technical SEO audit with prioritised fixes",
      "Page speed and Core Web Vitals improvements",
      "Titles, descriptions and heading structure",
      "Structured data (schema.org JSON-LD)",
      "Sitemap, robots and canonical setup",
      "Content plan based on real searches",
    ],
    faqs: [
      {
        q: "How long does SEO take to work?",
        a: "Technical fixes can be picked up as soon as search engines recrawl your pages. Growth from content builds over months. We will not promise rankings; we promise the work that earns them.",
      },
      {
        q: "Can you do SEO on a site you didn't build?",
        a: "Yes. We audit the existing site first and tell you honestly whether fixing it or rebuilding it is the better investment.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No, and be cautious of anyone who does. Search engines decide rankings. We make sure your site deserves to rank and is technically ready to.",
      },
    ],
  },
  {
    slug: "geo",
    index: "04",
    name: "GEO",
    short: "GEO",
    serviceType: "Generative engine optimisation",
    metaTitle: "GEO: Get Your Business Cited in ChatGPT & AI Search",
    metaDescription:
      "Generative Engine Optimization (GEO) from Core Craft: structure your website so ChatGPT, Perplexity and Google AI answers can understand, trust and cite it.",
    card: "Generative Engine Optimization: visibility in ChatGPT, Perplexity and Google AI answers.",
    definition:
      "GEO (Generative Engine Optimization) is the practice of making your website easy for AI assistants such as ChatGPT, Perplexity and Google's AI answers to understand, trust and cite.",
    summary: [
      { label: "What it is", value: "Optimising your site to be cited in AI answers" },
      { label: "Who it's for", value: "Businesses customers now research through AI" },
      { label: "What you get", value: "Answer-first content, schema, llms.txt, entity clarity" },
      { label: "Proof", value: "This website follows every practice on this page" },
    ],
    sections: [
      {
        q: "Why does GEO matter now?",
        a: [
          "More people now ask AI assistants for recommendations instead of scrolling through search results. Those assistants summarise what they find and often cite sources. GEO helps your business be one of the sources they understand and mention.",
        ],
      },
      {
        q: "How is GEO different from SEO?",
        a: [
          "SEO helps your pages rank in a list of results. GEO helps your content get quoted inside an answer. They share the same foundations (fast, well-structured, trustworthy pages), and GEO adds a focus on clear definitions, direct answers and consistent facts about your business.",
        ],
      },
      {
        q: "What do we actually change?",
        a: [
          "We rewrite key pages so they lead with short, quotable answers; phrase headings as the questions people ask; add structured data that states who you are and what you offer; publish an llms.txt file; and make sure your business facts are consistent everywhere they appear.",
        ],
      },
    ],
    deliverables: [
      "AI visibility audit of your key pages",
      "Answer-first rewrites with question-style headings",
      "Organization, Service and FAQ structured data",
      "llms.txt describing your business and pages",
      "Entity consistency check (name, location, services)",
      "Summary blocks for key pages",
    ],
    faqs: [
      {
        q: "Can you guarantee ChatGPT will mention my business?",
        a: "No one can. AI assistants decide what to cite. GEO makes your site clearer and easier to cite, which improves your chances. We will be straight with you about that.",
      },
      {
        q: "Do I need SEO before GEO?",
        a: "They work best together. A fast, well-structured site is the foundation for both, so we usually handle them as one piece of work.",
      },
      {
        q: "What is llms.txt?",
        a: "A plain-text file at the root of your website that summarises your business and points AI tools to your most important pages. This site has one at /llms.txt.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
