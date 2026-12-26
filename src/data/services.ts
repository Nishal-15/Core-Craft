/**
 * services.ts: the six services. Copy is written to be quotable:
 * a one-sentence definition, a summary block, and question-style headings.
 * Feeds: home cards, /services/[slug], Service JSON-LD, llms.txt.
 */

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: "websites" | "web-apps" | "ui-ux-design" | "ecommerce" | "seo" | "geo";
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
};

export const services: Service[] = [
  {
    slug: "websites",
    index: "01",
    name: "Custom Websites",
    short: "Custom websites",
    serviceType: "Website design and development",
    metaTitle: "Portfolio Website Design & Development",
    metaDescription:
      "Fast, custom-built portfolio and business websites for small businesses and startups across India. Designed, built and deployed by Core Craft.",
    card: "Business and portfolio sites, designed and custom-built to load fast and read clearly.",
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
          "We start with an audit of what you have today and what your customers search for. Then we design the pages in your brand, custom-build them to your brand (no bloated page-builder themes) and deploy to fast hosting with your domain connected.",
          "You work directly with the people designing and building your site, from first call to launch.",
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
  },
  {
    slug: "web-apps",
    index: "02",
    name: "Full-Stack Web Apps",
    short: "Full-stack web apps",
    serviceType: "Full-stack web application development",
    metaTitle: "Full-Stack Web Application Development",
    metaDescription:
      "Custom full-stack web applications from Core Craft: dashboards, portals, booking and internal tools, with front end, back end, database and deployment.",
    card: "Custom web applications: dashboards, portals and internal tools, from interface to database.",
    definition:
      "A full-stack web app is software that runs in the browser: a front end your users interact with, backed by a server, a database and integrations that do the real work.",
    summary: [
      { label: "What it is", value: "A custom web application, front end to back end" },
      { label: "Who it's for", value: "Businesses that need more than a website: portals, dashboards, tools" },
      { label: "What you get", value: "Interface, API, database, authentication and deployment" },
      { label: "Built with", value: "Modern frameworks, typed code and managed cloud hosting" },
    ],
    sections: [
      {
        q: "When do you need a web app instead of a website?",
        a: [
          "When people need to do something, not just read something: log in, manage records, book, upload, track orders or see their own data. A website informs; a web app handles a workflow.",
        ],
      },
      {
        q: "How do we build it?",
        a: [
          "We start by mapping the workflow, the users and their permissions, and the data the app has to store. Then we design the screens, build the front end and back end together, and deploy to managed hosting with backups and monitoring.",
          "We ship in small, working milestones, so you can review real screens early instead of waiting for one big reveal.",
        ],
      },
      {
        q: "What happens after launch?",
        a: [
          "We hand over documentation and access, and stay available for fixes, improvements and new features as your needs grow.",
        ],
      },
    ],
    deliverables: [
      "Workflow, user roles and data model plan",
      "Interface design for every key screen",
      "Front end and back end (API) development",
      "Database, authentication and permissions",
      "Integrations such as payments, email or third-party APIs",
      "Deployment, documentation and handover",
    ],
    faqs: [
      {
        q: "What kind of web apps do you build?",
        a: "Client portals, admin dashboards, booking and enquiry systems, internal tools and other custom business workflows that run in the browser.",
      },
      {
        q: "Can you connect it to the tools we already use?",
        a: "Usually, yes. If a tool offers an API, such as payments, email, CRM or spreadsheets, we can integrate it. We confirm feasibility during planning.",
      },
      {
        q: "Will we own the code?",
        a: "Yes. The code, data and accounts are yours, and we hand over everything needed to run and maintain the app.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    index: "03",
    name: "UI/UX Design",
    short: "UI/UX design",
    serviceType: "User interface and user experience design",
    metaTitle: "UI/UX Design for Websites and Online Stores",
    metaDescription:
      "User flows, wireframes and polished interface designs for websites and online stores, ready for development. UI/UX design by Core Craft.",
    card: "User flows, wireframes and polished interface designs, ready for development.",
    definition:
      "UI/UX design is planning how a website or app works (user experience) and how it looks (user interface), so visitors can find what they need and take action without friction.",
    summary: [
      { label: "What it is", value: "User experience and interface design" },
      { label: "Who it's for", value: "Businesses planning or redesigning a website or online store" },
      { label: "What you get", value: "User flows, wireframes, UI designs, prototype and handoff" },
      { label: "Proof", value: "Lift Arc Industries and DRKC" },
    ],
    sections: [
      {
        q: "What does UI/UX design include?",
        a: [
          "It covers both structure and appearance. We map user flows and a sitemap, wireframe the key pages, then design the interface for desktop and mobile with a consistent set of colours, type and components.",
        ],
      },
      {
        q: "Why does it matter for a business website?",
        a: [
          "Because visitors need to understand what you offer and how to act on it. Clear structure and consistent design help them find information, trust what they see and complete an enquiry or purchase without confusion.",
        ],
      },
      {
        q: "How do we approach it?",
        a: [
          "Structure first, visuals second. We agree on your goals and your visitors' main tasks, settle the flows and wireframes together, then move to high-fidelity designs and a clickable prototype you can review before development begins.",
        ],
      },
    ],
    deliverables: [
      "User flows and sitemap",
      "Wireframes for key pages",
      "High-fidelity UI designs for desktop and mobile",
      "Clickable prototype",
      "Small design system: colours, type and components",
      "Developer-ready handoff",
    ],
    faqs: [
      {
        q: "Can you redesign an existing website?",
        a: "Yes. We redesign the interface and structure while keeping what already works.",
      },
      {
        q: "Can you design a site that another team will build?",
        a: "Yes. We provide developer-ready designs and a handoff.",
      },
      {
        q: "Do I need UI/UX design for a small website?",
        a: "Every website benefits from a clear structure. For small sites we keep the design process lean.",
      },
      {
        q: "Is UI/UX design included when you build my website?",
        a: "Yes. Every website and store we build includes it. This service is for design-only projects or deeper UX work.",
      },
    ],
  },
  {
    slug: "ecommerce",
    index: "04",
    name: "E-Commerce",
    short: "E-commerce",
    serviceType: "Ecommerce website design and development",
    metaTitle: "Ecommerce Website Development for Small Businesses",
    metaDescription:
      "Responsive online stores with clear navigation and a smooth checkout, designed and built by Core Craft for small businesses across India.",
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
        q: "Do you work with brands across India and abroad?",
        a: "Yes. We work with businesses across India and with international clients, remotely.",
      },
    ],
  },
  {
    slug: "seo",
    index: "05",
    name: "Maintenance & SEO",
    short: "Maintenance & SEO",
    serviceType: "Search engine optimisation",
    metaTitle: "Website Maintenance & SEO Services: Technical & On-Page",
    metaDescription:
      "Website maintenance and SEO from Core Craft: updates, fixes, site speed, structure, structured data and content that answers real searches.",
    card: "Ongoing updates and fixes, plus technical and on-page SEO that helps customers find you on Google.",
    definition:
      "SEO (search engine optimisation) is the work of making your website easy for search engines to understand and worth showing to people searching for what you offer.",
    summary: [
      { label: "What it is", value: "Ongoing maintenance plus technical, on-page and content SEO" },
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
        q: "What does maintenance cover?",
        a: [
          "Content and image updates, small design changes, dependency and security updates, broken-link and error fixes, and keeping hosting, domain and SSL in order. Requests go straight to the people who built or know your site.",
        ],
      },
      {
        q: "How do we show our SEO work?",
        a: [
          "We do not publish client SEO numbers we cannot stand behind. Instead, this website is our live demo: semantic HTML, structured data on every page, a sitemap, fast loading and content written as clear answers. You are welcome to inspect it.",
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
      "Ongoing content updates, fixes and security updates",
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
        a: "No. Search engines decide rankings, so no provider can guarantee a position. We make sure your site deserves to rank and is technically ready to.",
      },
    ],
  },
  {
    slug: "geo",
    index: "06",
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
        a: "No. AI assistants decide what to cite, so a mention cannot be guaranteed. GEO makes your site clearer and easier to cite, which improves your chances.",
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
