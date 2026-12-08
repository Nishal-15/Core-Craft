/** PageHeader: inner-page hero with breadcrumb, spec label, H1 and intro. */
import Link from "next/link";
import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";

type Crumb = { name: string; path: string };

export function PageHeader({ label, title, intro, crumbs, children }: { label: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <header className="relative z-10 pb-12 pt-28 md:pb-16 md:pt-36">
      <JsonLd data={breadcrumbLd(all)} />
      <div className="container-grid">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="spec flex flex-wrap items-center gap-2">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? (
                  <>
                    <Link href={c.path} className="hover:text-fg">{c.name}</Link>
                    <span aria-hidden="true">/</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-fg">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="spec mb-6">{label}</p>
        <SplitReveal as="h1" className="max-w-[18ch] text-[length:var(--text-display-lg)] leading-[0.95] tracking-[-0.03em]">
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
