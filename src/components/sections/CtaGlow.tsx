"use client";
/** The CTA band shifts from black to a deep accent-black as it scrolls into view. */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/device";

export function CtaGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) {
      gsap.set(ref.current, { opacity: 1 });
      return;
    }
    gsap.fromTo(
      ref.current,
      { opacity: 0 },
      { opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current.parentElement, start: "top 85%", end: "center center", scrub: true } }
    );
  });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 110%, color-mix(in srgb, var(--c-accent) 38%, transparent) 0%, color-mix(in srgb, var(--c-accent) 12%, transparent) 40%, transparent 70%), linear-gradient(180deg, var(--c-base) 0%, color-mix(in srgb, var(--c-accent) 8%, var(--c-base)) 100%)",
      }}
    />
  );
}
