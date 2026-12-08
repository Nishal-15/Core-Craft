"use client";
/**
 * Scroll driver for ProcessSteps (desktop + motion-OK only, via gsap.matchMedia).
 * A fill line scrubs 0 → 1 (scaleX, origin left) while the section scrolls from
 * "top 75%" to "bottom 60%"; each node gets `data-on` as the line passes it.
 * Nothing is pinned. Elsewhere the fill stays empty and the list is static.
 */
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { DESKTOP_MOTION_QUERY } from "@/lib/device";

export function ProcessDriver() {
  useGSAP(() => {
    const section = document.getElementById("process");
    const fill = section?.querySelector<HTMLElement>("[data-process-fill]");
    if (!section || !fill) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-process-node]", section);
    const mm = gsap.matchMedia();

    mm.add(DESKTOP_MOTION_QUERY, () => {
      // Node i sits at i/4 of the track width (matches ProcessSteps' left offsets).
      const syncNodes = (progress: number) =>
        nodes.forEach((n, i) => n.toggleAttribute("data-on", progress >= i / nodes.length - 0.001));

      gsap.set(fill, { scaleX: 0 });
      syncNodes(0);
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 60%",
        scrub: true,
        animation: gsap.to(fill, { scaleX: 1, ease: "none" }),
        onUpdate: (self) => syncNodes(self.progress),
      });
      return () => {
        st.kill();
        nodes.forEach((n) => n.removeAttribute("data-on"));
      };
    });
    return () => mm.revert();
  });
  return null;
}
