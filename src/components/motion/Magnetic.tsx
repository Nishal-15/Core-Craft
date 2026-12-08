"use client";
/**
 * Magnetic: the child drifts toward the cursor while hovered, then
 * springs back. Desktop fine-pointer only; off for reduced motion.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { pointerEffectsAllowed } from "./pointer";

export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !pointerEffectsAllowed() || !contextSafe) return;
      const xTo = gsap.quickTo(el, "x", { duration: DURATION.md, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: DURATION.md, ease: "power3.out" });
      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      });
      const leave = contextSafe(() => {
        xTo(0);
        yTo(0);
      });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
