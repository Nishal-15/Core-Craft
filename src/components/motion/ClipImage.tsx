"use client";
/**
 * ClipImage: reveals its content with a clip-path wipe from the bottom edge.
 * Used for case-study banners and any imagery. Reduced motion: fade.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";

export function ClipImage({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const reduced = prefersReducedMotion();
      return registerReveal(el, {
        prepare: contextSafe(() =>
          reduced ? gsap.set(el, { opacity: 0 }) : gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" })
        ),
        play: contextSafe(() =>
          reduced
            ? gsap.to(el, { opacity: 1, duration: DURATION.sm })
            : gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.lg, clearProps: "clipPath" })
        ),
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
