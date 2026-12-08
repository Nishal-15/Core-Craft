import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { DrawLine } from "@/components/motion/DrawLine";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl } from "@/site.config";

export const metadata: Metadata = buildMetadata({
  title: "About: A Two-Founder Web Studio in Coimbatore",
  description:
    "Core Craft is Nishal R and Srisakthi R: a small, senior web studio in Coimbatore, Tamil Nadu. You work directly with the people designing and building your site.",
  path: "/about",
});

const principles = [
  { k: "Core", t: "Fundamentals first", b: "Speed, structure and search readiness are not extras. They are the base every design sits on." },
  { k: "Craft", t: "Care in the details", b: "Spacing, motion, copy and code: we finish the parts most people never notice, because your customers feel them." },
  { k: "Direct", t: "No middle layer", b: "You talk to the two people doing the work. Decisions are faster and nothing gets lost in translation." },
  { k: "Honest", t: "No invented numbers", b: "We don't promise rankings or publish results we can't verify. We tell you what to expect, plainly." },
];

export default function AboutPage() {
  const people = siteConfig.founders.map((f) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: f.name,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    url: absoluteUrl("/about"),
  }));
  return (
    <>
      <JsonLd data={people} />
      <PageHeader
        label="About"
        crumbs={[{ name: "About", path: "/about" }]}
        title={
          <>
            Who is <em>Core Craft?</em>
          </>
        }
        intro={
          <p>
            <strong className="font-medium text-fg">In short:</strong> we&apos;re Nishal R and Srisakthi R, a two-founder web studio in {siteConfig.location.city}, {siteConfig.location.region}. We design, build and optimise websites and online stores for small businesses and startups across India.
          </p>
        }
      />

      <section aria-labelledby="team-title" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <div className="grid-12 mt-6 gap-y-10">
            <p className="spec col-span-12 md:col-span-3">01 / The team</p>
            <div className="col-span-12 md:col-span-9">
              <h2 id="team-title" className="max-w-[18ch] text-[length:var(--text-display-sm)]">
                Two founders. <em>Every project.</em>
              </h2>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {siteConfig.founders.map((f) => (
                  <li key={f.name}>
                    <FadeIn>
                      {/* Photo placeholder: replace with a 4:5 AVIF/WebP portrait (e.g. /team/nishal.avif) */}
                      <div
                        role="img"
                        aria-label={`Photo of ${f.name} (coming soon)`}
                        className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[16px] border border-line bg-card p-6"
                        style={{ background: "linear-gradient(180deg, var(--c-line) 0%, var(--c-card) 70%)" }}
                      >
                        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-display text-[7rem] text-line">
                          {f.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                        <span className="spec relative">[PHOTO]</span>
                      </div>
                      <h3 className="mt-5 font-display text-3xl">{f.name}</h3>
                      <p className="spec mt-1">{f.role}</p>
                      <p className="mt-3 text-muted">{f.bio}</p>
                    </FadeIn>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <div className="grid-12 mt-6 gap-y-8">
            <p className="spec col-span-12 md:col-span-3">02 / Why a small studio?</p>
            <div className="col-span-12 max-w-3xl space-y-5 text-lg text-fg/85 md:col-span-9">
              <h2 id="why-title" className="mb-8 text-[length:var(--text-display-sm)] text-fg">
                Why work with a studio of two?
              </h2>
              <p>
                Because the people you brief are the people who build. There&apos;s no account manager relaying messages and no junior team you never meet. When you ask a question, the answer comes from someone who knows your code.
              </p>
              <p>
                Our name is the brief we hold ourselves to. <strong className="font-display text-xl font-semibold text-fg">Core</strong>: strong fundamentals like speed, SEO and structure. <strong className="font-display text-xl font-semibold text-fg">Craft</strong>: precision and care in every detail you see, and the ones you don&apos;t.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <div className="grid-12 mt-6 gap-y-8">
            <p className="spec col-span-12 md:col-span-3">03 / Principles</p>
            <div className="col-span-12 md:col-span-9">
              <h2 id="principles-title" className="text-[length:var(--text-display-sm)]">What do we stand for?</h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                {principles.map((p) => (
                  <li key={p.k} className="rounded-[16px] border border-line bg-card p-7">
                    <p className="spec">{p.k}</p>
                    <h3 className="mt-4 font-display text-2xl">{p.t}</h3>
                    <p className="mt-3 text-muted">{p.b}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
