import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { projects } from "@/data/projects";
import { projectLd } from "@/lib/jsonld";
import { getService } from "@/data/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { WorkList } from "@/components/work/WorkList";

export const metadata: Metadata = buildMetadata({
  title: "Work: Portfolio Websites & Ecommerce Projects",
  description:
    "Selected Core Craft projects: DRKC and Lift Arc Industries (portfolio websites) and Ahankara Studios (ecommerce, in progress).",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={projects.map((p) => projectLd(p, getService(p.serviceSlug)))} />
      <PageHeader
        label="Selected work · 2026"
        crumbs={[{ name: "Work", path: "/work" }]}
        title={
          <>
            Work we&apos;ve <em className="italic">shipped.</em>
          </>
        }
        intro={<p>Two live portfolio websites and an online store in progress. Every project was designed, built or deployed by the two of us.</p>}
      />
      <section aria-label="Projects" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <WorkList projects={projects} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
