"use client";
/**
 * Marquee: infinite horizontal loop that speeds up with scroll velocity,
 * then eases back. Reduced motion: a static row (content duplicated is aria-hidden).
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/device";

export function Marquee({ children, speed = 40, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;
      // Track holds two identical halves; moving -50% loops seamlessly.
      const loop = gsap.to(trackRef.current, { xPercent: -50, ease: "none", duration: speed, repeat: -1 });
      // Pause when off-screen to save work.
      const vis = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
          gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => {
            gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "machined" });
          } });
        },
      });
      return () => vis.kill();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
