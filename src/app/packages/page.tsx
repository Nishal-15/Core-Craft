import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqLd } from "@/lib/jsonld";
import { faqs } from "@/data/content";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/sections/PageHeader";
import { Packages } from "@/components/sections/Packages";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { DrawLine } from "@/components/motion/DrawLine";

export const metadata: Metadata = buildMetadata({
  title: "Packages & Pricing: Websites, Online Stores, SEO + GEO",
  description:
    "Three clear packages from Core Craft: Foundation (portfolio website), Commerce (online store) and Visibility (monthly SEO + GEO). Fixed quotes after a free audit.",
  path: "/packages",
});

const pricingFaqs = faqs.filter((f) => /cost|long|own|guarantee|audit/i.test(f.q));

const always = [
  "You work directly with both founders",
  "Hand-built, fast-loading pages",
  "SEO and structured data on every page",
  "Responsive on every screen size",
  "Accessible, keyboard-friendly markup",
  "Your domain, content and site stay yours",
];

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={faqLd(pricingFaqs)} />
      <PageHeader
        label="Packages"
        crumbs={[{ name: "Packages", path: "/packages" }]}
        title={
          <>
            How much does a website <em className="italic">cost?</em>
          </>
        }
        intro={
          <p>
            <strong className="font-medium text-fg">In short:</strong> it depends on scope, so we start with a free audit and then give you a fixed quote. These three packages are where most projects begin.
          </p>
        }
      />
      <div className="-mt-24 md:-mt-36">
        <Packages index="01" />
      </div>
      <section aria-labelledby="always-title" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <div className="grid-12 mt-6 gap-y-8">
            <p className="spec col-span-12 md:col-span-3">02 / Always included</p>
            <div className="col-span-12 md:col-span-9">
              <h2 id="always-title" className="text-[length:var(--text-display-sm)]">What comes with every package?</h2>
              <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
                {always.map((a) => (
                  <li key={a} className="flex gap-4 border-b border-line py-4 text-lg">
                    <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-muted" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Faq items={pricingFaqs} index="03" title={<>Pricing <em className="italic">questions</em></>} />
      <FinalCta />
    </>
  );
}
