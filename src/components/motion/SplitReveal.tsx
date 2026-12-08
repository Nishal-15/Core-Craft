"use client";
/**
 * SplitReveal: splits text into masked lines and lifts them into view with the
 * shared ease + stagger. The split is reverted after the reveal, so resizing
 * never leaves stale line breaks. Reduced motion: a simple opacity fade.
 * No JS: text is just visible. Timing rules live in lib/reveal.ts.
 */
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DURATION, STAGGER } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";

type Props = { as?: ElementType; children: ReactNode; className?: string; delay?: number; id?: string };

export function SplitReveal({ as: Tag = "div", children, className, delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const reduced = prefersReducedMotion();
      let split: SplitText | null = null;

      const prepare = contextSafe(() => {
        if (reduced) return void gsap.set(el, { opacity: 0 });
        split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set(split.lines, { yPercent: 110 });
      });
      const play = contextSafe(() => {
        if (reduced) return void gsap.to(el, { opacity: 1, duration: DURATION.sm, delay });
        gsap.to(split!.lines, {
          yPercent: 0,
          duration: DURATION.lg,
          stagger: STAGGER,
          delay,
          onComplete: () => split?.revert(),
        });
      });
      return registerReveal(el, { prepare, play });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
