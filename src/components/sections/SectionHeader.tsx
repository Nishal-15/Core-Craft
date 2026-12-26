/** SectionHeader: drawn hairline, then display heading (muted two-tone accent) and intro, left-aligned. */
import type { ReactNode } from "react";
import { DrawLine } from "@/components/motion/DrawLine";
import { SplitReveal } from "@/components/motion/SplitReveal";

type Props = { title: ReactNode; intro?: ReactNode; id?: string };

export function SectionHeader({ title, intro, id }: Props) {
  return (
    <div className="mb-8 md:mb-10">
      <DrawLine />
      <SplitReveal as="h2" id={id} className="mt-6 max-w-[24ch] text-[length:var(--text-display-md)]">
        {title}
      </SplitReveal>
      {intro && <div className="mt-4 max-w-2xl text-base text-muted md:text-lg">{intro}</div>}
    </div>
  );
}
