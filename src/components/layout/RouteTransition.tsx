"use client";
/**
 * RouteTransition: black panel wipe with the wordmark (~500 ms total).
 *
 * A capture-phase click listener intercepts internal links (including
 * links inside MDX), wipes the panel in, navigates, then wipes it out.
 * New-page entrance reveals wait for the "cover lift" event, so they
 * play as the panel leaves. Reduced motion: a quick crossfade instead.
 */
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LazyMotion, m, type Variants } from "motion/react";
import { loadMotionFeatures } from "@/lib/motionFeatures";
import { ScrollTrigger } from "@/lib/gsap";
import { EASE_BEZIER } from "@/lib/motion";
import { setCovered } from "@/lib/cover";
import { prefersReducedMotion } from "@/lib/device";
import { Wordmark } from "@/components/ui/Wordmark";
import { scrollToHash } from "./SmoothScroll";

type Phase = "idle" | "in" | "out";

const wipe: Variants = {
  idle: { clipPath: "inset(100% 0% 0% 0%)", transition: { duration: 0 } },
  in: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.25, ease: EASE_BEZIER } },
  out: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.3, ease: EASE_BEZIER } },
};
const fade: Variants = {
  idle: { opacity: 0, transition: { duration: 0 } },
  in: { opacity: 1, transition: { duration: 0.15 } },
  out: { opacity: 0, transition: { duration: 0.2 } },
};

export function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef<{ href: string; hash: string } | null>(null);
  const reduced = useRef(false);

  // Intercept internal link clicks.
  useEffect(() => {
    reduced.current = prefersReducedMotion();
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // Same page (hash jump or same URL): let Lenis / the browser handle it.
      if (url.pathname === location.pathname) return;
      // Non-page files (llms.txt, sitemap.xml, images) load normally.
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
      e.preventDefault();
      pending.current = { href: url.pathname + url.search + url.hash, hash: url.hash };
      setCovered(true);
      setPhase("in");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // When the new route has rendered: scroll, refresh triggers, wipe out.
  useEffect(() => {
    if (phase !== "in" || !pending.current) return;
    const target = pending.current;
    // pathname has changed → new page is in the DOM
    if (pathname !== new URL(target.href, location.href).pathname) return;
    pending.current = null;
    requestAnimationFrame(() => {
      scrollToHash(target.hash);
      ScrollTrigger.refresh();
      setPhase("out");
    });
  }, [pathname, phase]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-base"
        variants={reduced.current ? fade : wipe}
        initial="idle"
        animate={phase}
        style={{ pointerEvents: phase === "idle" ? "none" : "auto" }}
        onAnimationComplete={(def) => {
          if (def === "in" && pending.current) router.push(pending.current.href, { scroll: false });
          if (def === "out") setPhase("idle");
        }}
        onAnimationStart={(def) => {
          // Let the next page's reveals start as the panel begins to lift.
          if (def === "out") setCovered(false);
        }}
      >
        <Wordmark className="text-5xl md:text-7xl" />
      </m.div>
    </LazyMotion>
  );
}
