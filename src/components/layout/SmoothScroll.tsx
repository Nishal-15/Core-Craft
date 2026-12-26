"use client";
/**
 * SmoothScroll: Lenis smooth scrolling, driven by GSAP's ticker so
 * ScrollTrigger and Lenis share one clock. Disabled for reduced motion.
 * The instance is exposed on window.__lenis for the route transition.
 */
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/device";

type W = Window & { __lenis?: Lenis };

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true /* html scroll-padding-top already clears the header */, autoRaf: false });
    (window as W).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Direct load of /#section: realign once fonts have settled the layout.
    const { hash } = location;
    if (hash) document.fonts.ready.then(() => requestAnimationFrame(() => document.getElementById(hash.slice(1)) && scrollToHash(hash)));
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as W).__lenis;
    };
  }, []);
  return null;
}

/** Scroll helper that works with or without Lenis. */
export function scrollToTop() {
  const lenis = (window as W).__lenis;
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Jump to "#id" after a route change (top of the page when there is no such element). */
export function scrollToHash(hash: string) {
  const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!el) return scrollToTop();
  const lenis = (window as W).__lenis;
  if (!lenis) return el.scrollIntoView();
  lenis.resize(); // the new page's height isn't cached yet; without this the target is clamped
  lenis.scrollTo(el, { immediate: true, force: true });
}

/**
 * Smoothly scroll to an element id on the current page, or to the top when id
 * is empty (Lenis when running, native otherwise). Instant under reduced motion.
 * No offsets anywhere: both paths honour html scroll-padding-top.
 */
export function smoothScrollToId(id: string) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return;
  const reduce = prefersReducedMotion();
  const lenis = (window as W).__lenis;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(el ?? 0, { duration: 1.2, force: true });
  } else if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
