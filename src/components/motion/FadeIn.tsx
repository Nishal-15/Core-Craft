"use client";
/** FadeIn: generic block entrance (small rise + fade). Reduced motion: fade only. */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";

export function FadeIn({ children, className, delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const dy = prefersReducedMotion() ? 0 : y;
      return registerReveal(el, {
        prepare: contextSafe(() => gsap.set(el, { opacity: 0, y: dy })),
        play: contextSafe(() => gsap.to(el, { opacity: 1, y: 0, duration: DURATION.md, delay })),
      });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
