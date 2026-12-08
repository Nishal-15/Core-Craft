"use client";
/**
 * TiltCard: subtle 3D tilt (±max°) plus a cursor-follow glow (GlowFollow).
 * The glow is a neutral light (theme --glow), never the accent, so the accent stays rare.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { pointerEffectsAllowed } from "./pointer";

type Props = { children: ReactNode; className?: string; max?: number; glow?: boolean };

export function TiltCard({ children, className = "", max = 6, glow = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !pointerEffectsAllowed() || !contextSafe) return;
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, "rotationX", { duration: DURATION.md, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: DURATION.md, ease: "power3.out" });
      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 2 * max);
        rx(-(py - 0.5) * 2 * max);
        if (glow) {
          el.style.setProperty("--mx", `${px * 100}%`);
          el.style.setProperty("--my", `${py * 100}%`);
        }
      });
      const leave = contextSafe(() => {
        rx(0);
        ry(0);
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
    <div ref={ref} className={`group relative will-change-transform ${className}`}>
      {glow && <GlowFollow />}
      {children}
    </div>
  );
}

/** GlowFollow: radial light that tracks --mx/--my set by the parent. */
export function GlowFollow() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-[400ms] ease-[var(--ease-machined)] group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--glow) / 0.07), transparent 60%)",
      }}
    />
  );
}
