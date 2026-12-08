"use client";
/** DrawLine: a hairline rule that draws across (left → right) before a section. */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";

export function DrawLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe || prefersReducedMotion()) return;
      return registerReveal(el, {
        prepare: contextSafe(() => gsap.set(el, { scaleX: 0 })),
        play: contextSafe(() => gsap.to(el, { scaleX: 1, duration: DURATION.lg })),
      });
    },
    { scope: ref }
  );
  return <div ref={ref} aria-hidden="true" className={`hairline ${className}`} />;
}
