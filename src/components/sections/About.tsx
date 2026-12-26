/** About: who we are and how we work, our four principles, and what every site ships with. */
import { siteConfig } from "@/site.config";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeader } from "./SectionHeader";

const principles = [
  { k: "Core", t: "Fundamentals first", b: "Speed, structure and search readiness are not extras. They are the base every design sits on." },
  { k: "Craft", t: "Care in the details", b: "Spacing, motion, copy and code: we finish the parts most people never notice, because your customers feel them." },
  { k: "Direct", t: "No middle layer", b: "You speak with the people designing and building your site. Decisions are faster and nothing gets lost in translation." },
  { k: "Honest", t: "No invented numbers", b: "We don't promise rankings or publish results we can't verify. We tell you what to expect, plainly." },
];

const lcp = siteConfig.lighthouse.lcpSeconds;
const fundamentals = [
  { label: "Structure", text: "Semantic HTML, clean URLs and schema on every page." },
  /* Honest speed line: a measured number only once one exists, otherwise our budget. */
  { label: "Speed", text: lcp ? `LCP ${lcp}s, measured on this site.` : "Built to a budget: LCP under 2.0s, CLS under 0.05." },
  { label: "Search", text: "Titles, sitemaps and answers Google and AI assistants can quote." },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          id="about-title"
          title={
            <>
              Clear process. <em>Direct communication.</em>
            </>
          }
        />
        <div className="grid max-w-5xl gap-4 text-base text-fg/85 md:grid-cols-2 md:gap-10 md:text-lg">
          <p>
            Core Craft is a web design and development studio. The people you brief are the people who design and build your site. There are no account managers relaying messages, so questions get informed answers and decisions move quickly.
          </p>
          <p>
            Our name is the brief we hold ourselves to. <strong className="font-semibold text-fg">Core</strong>: strong fundamentals like speed, SEO and structure. <strong className="font-semibold text-fg">Craft</strong>: precision and care in every detail you see, and the ones you don&apos;t.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.k}>
              <FadeIn delay={i * 0.06} className="h-full">
                <div className="h-full rounded-[16px] border border-line bg-card p-5">
                  <p className="spec">{p.k}</p>
                  <h3 className="mt-3 font-display text-[1.125rem]">{p.t}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{p.b}</p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-display text-[1.125rem]">Every site ships with</h3>
        <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-3">
          {fundamentals.map((f) => (
            <div key={f.label} className="border-t border-line pt-3">
              <dt className="spec text-fg">{f.label}</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-muted">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
