/**
 * Home: preloader → hero (illustrated visual) → marquee → services → featured work →
 * fundamentals → process → packages → FAQ → final CTA. Testimonials and Stats are
 * built but hidden by flags.
 */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqLd } from "@/lib/jsonld";
import { faqs } from "@/data/content";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { ServiceMarquee } from "@/components/sections/ServiceMarquee";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { Fundamentals } from "@/components/sections/Fundamentals";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Packages } from "@/components/sections/Packages";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Testimonials, Stats } from "@/components/sections/Hidden";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Core Craft: Websites & online stores that rank on Google and get cited by AI",
    description:
      "Core Craft is a two-founder web studio in Coimbatore. We design and build portfolio websites and online stores, with SEO and GEO built in. Book a call or get a free site audit.",
    path: "/",
  }),
  title: { absolute: "Core Craft: Websites & online stores that rank on Google and get cited by AI" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <Hero />
      <ServiceMarquee />
      <ServicesGrid />
      <Stats />
      <WorkGallery />
      <Fundamentals />
      <ProcessSteps />
      <Testimonials />
      <Packages />
      <Faq items={faqs} index="07" />
      <FinalCta />
    </>
  );
}
