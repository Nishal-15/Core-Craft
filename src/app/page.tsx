/**
 * Home is the whole site, in nav order: preloader → hero → marquee → services →
 * work → process → packages → about → insights → FAQ → contact. Services, work
 * and insights link on to their own detail pages. Testimonials and Stats are
 * built but hidden by flags.
 */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqLd, serviceLd } from "@/lib/jsonld";
import { faqs } from "@/data/content";
import { services } from "@/data/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { ServiceMarquee } from "@/components/sections/ServiceMarquee";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Packages } from "@/components/sections/Packages";
import { About } from "@/components/sections/About";
import { Insights } from "@/components/sections/Insights";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Testimonials, Stats } from "@/components/sections/Hidden";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Core Craft: Freelance Web Design & Development Studio | Websites, Web Apps, SEO & GEO",
    description:
      "Hire Core Craft, a freelance web design and development studio: custom websites, full-stack web apps, UI/UX design and online stores, with SEO and GEO built in. Fixed quotes, direct contact, free site audit.",
    path: "/",
  }),
  title: { absolute: "Core Craft: Freelance Web Design & Development Studio | Websites, Web Apps, SEO & GEO" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[faqLd(faqs), ...services.map((s) => serviceLd(s))]} />
      <Hero />
      <ServiceMarquee />
      <ServicesGrid />
      <Stats />
      <WorkGallery />
      <ProcessSteps />
      <Testimonials />
      <Packages />
      <About />
      <Insights />
      <Faq items={faqs} />
      <Contact />
    </>
  );
}
