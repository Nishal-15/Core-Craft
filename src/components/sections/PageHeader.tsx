/** PageHeader: inner-page hero with a back button, H1 and intro (breadcrumbs stay in JSON-LD only). */
import { BackButton } from "@/components/ui/BackButton";
import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";

type Crumb = { name: string; path: string };

export function PageHeader({ title, intro, crumbs, children }: { title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  const parent = all.length > 1 ? all[all.length - 2] : undefined;
  return (
    <header className="relative z-10 pb-12 pt-28 md:pb-16 md:pt-36">
      <JsonLd data={breadcrumbLd(all)} />
      <div className="container-grid">
        {parent && (
          <div className="mb-8">
            <BackButton href={parent.path} label={`Back to ${parent.name.toLowerCase()}`} />
          </div>
        )}
        <SplitReveal as="h1" className="max-w-[18ch] text-[length:var(--text-display-lg)] ">
          {title}
        </SplitReveal>
        {intro && (
          <FadeIn delay={0.2}>
            <div className="mt-6 max-w-2xl text-base text-fg/85 md:text-lg">{intro}</div>
          </FadeIn>
        )}
        {children}
      </div>
    </header>
  );
}
