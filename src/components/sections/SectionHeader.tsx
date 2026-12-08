/** SectionHeader: drawn hairline, spec label, display heading with muted two-tone accent. */
import type { ReactNode } from "react";
import { DrawLine } from "@/components/motion/DrawLine";
import { SplitReveal } from "@/components/motion/SplitReveal";

type Props = { index: string; label: string; title: ReactNode; intro?: ReactNode; id?: string; as?: "h1" | "h2" };

export function SectionHeader({ index, label, title, intro, id, as = "h2" }: Props) {
  return (
    <div className="mb-10 md:mb-14">
      <DrawLine />
      <div className="grid-12 mt-5 gap-y-6">
        <p className="spec col-span-12 md:col-span-3">
          {index} / {label}
        </p>
        <div className="col-span-12 md:col-span-9">
          <SplitReveal as={as} id={id} className="max-w-[18ch] text-[length:var(--text-display-md)]">
            {title}
          </SplitReveal>
          {intro && <div className="mt-5 max-w-2xl text-base text-muted md:text-lg">{intro}</div>}
        </div>
      </div>
    </div>
  );
}
