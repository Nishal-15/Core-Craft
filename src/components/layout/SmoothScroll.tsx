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
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: 0 } /* html scroll-padding-top already clears the header */, autoRaf: false });
    (window as W).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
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

export function scrollToHash(hash: string) {
  const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!el) return scrollToTop();
  const lenis = (window as W).__lenis;
  if (lenis) lenis.scrollTo(el, { immediate: true, force: true, offset: -96 });
  else el.scrollIntoView();
}

/**
 * Smoothly scroll to an element id on the current page (Lenis when running,
 * native otherwise). Instant under reduced motion. Returns false if the id
 * isn't on this page, so callers can fall back to normal navigation.
 */
/**
 * html scroll-padding-top (6rem) already clears the header, and every section
 * has its own top padding, so pull back most of the 6rem to avoid a double gap.
 */
const SECTION_OFFSET = 80;

export function smoothScrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = (window as W).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: SECTION_OFFSET, duration: reduce ? 0 : 1.2, immediate: reduce, force: true });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  return true;
}
