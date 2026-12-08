import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "Our Process: Audit, Design, Build, Optimise",
  description:
    "How Core Craft works: a four-step process (Audit, Design, Build, Optimise) where you deal directly with the two founders building your website.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        label="Process"
        crumbs={[{ name: "Process", path: "/process" }]}
        title={
          <>
            How do we <em className="italic">work?</em>
          </>
        }
        intro={
          <p>
            <strong className="font-medium text-fg">In short:</strong> four steps (Audit, Design, Build, Optimise), with the same two people from first call to launch and beyond. No hand-offs, no account managers.
          </p>
        }
      />
      <div className="-mt-16 md:-mt-24">
        <ProcessSteps index="01" />
      </div>
      <FinalCta />
    </>
  );
}
