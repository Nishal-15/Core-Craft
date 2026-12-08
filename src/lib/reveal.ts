"use client";
/**
 * reveal.ts: one shared, layout-free entrance system for all reveal primitives
 * (SplitReveal, FadeIn, DrawLine, ClipImage).
 *
 * Why: per-element ScrollTriggers each measure layout at mount; with ~40 of
 * them per page that cost ~400 ms of main-thread time on mid-range phones.
 * IntersectionObserver reports positions asynchronously, in one batch, with
 * no forced layout.
 *
 * Rules (unchanged from the design):
 *  - On screen at load, nothing covering it  → leave it alone (LCP-safe, no flash).
 *  - On screen, behind preloader/route panel → hide, then play as the cover lifts.
 *  - Below the fold → hide while still off-screen (PREPARE zone), play on arrival.
 *  - Already scrolled past (e.g. hash jump)  → leave it alone.
 */
import { isCovered, onCoverLift } from "./cover";

type Handlers = { prepare: () => void; play: () => void };
type Item = Handlers & { stage: "new" | "prepared" | "done"; offCover?: () => void };

const items = new Map<Element, Item>();
let prepareIO: IntersectionObserver | null = null;
let playIO: IntersectionObserver | null = null;

function observers() {
  if (prepareIO && playIO) return { prepareIO, playIO };
  // Fires when an element is on screen OR within 40% of a screen below it.
  prepareIO = new IntersectionObserver(onPrepare, { rootMargin: "0px 0px 40% 0px" });
  // Fires when an element is ~10% into the viewport.
  playIO = new IntersectionObserver(onPlay, { rootMargin: "0px 0px -10% 0px" });
  return { prepareIO, playIO };
}

function onPrepare(entries: IntersectionObserverEntry[]) {
  const vh = window.innerHeight;
  for (const e of entries) {
    const item = items.get(e.target);
    if (!item || item.stage !== "new" || !e.isIntersecting) continue;
    prepareIO!.unobserve(e.target);
    const r = e.boundingClientRect;
    const onScreen = r.top < vh && r.bottom > 0;
    if (r.bottom <= 0) {
      item.stage = "done"; // scrolled past already
    } else if (onScreen) {
      if (isCovered()) {
        item.prepare();
        item.stage = "prepared";
        item.offCover = onCoverLift(() => finish(e.target));
      } else {
        item.stage = "done"; // visible at first paint: leave it be
      }
    } else {
      item.prepare(); // still below the fold: safe to hide
      item.stage = "prepared";
      playIO!.observe(e.target);
    }
  }
}

function onPlay(entries: IntersectionObserverEntry[]) {
  for (const e of entries) if (e.isIntersecting) finish(e.target);
}

function finish(el: Element) {
  const item = items.get(el);
  if (!item || item.stage !== "prepared") return;
  item.stage = "done";
  playIO?.unobserve(el);
  item.play();
}

/** Register an element; returns an unregister function. */
export function registerReveal(el: Element, handlers: Handlers) {
  const { prepareIO } = observers();
  items.set(el, { ...handlers, stage: "new" });
  prepareIO.observe(el);
  return () => {
    const item = items.get(el);
    item?.offCover?.();
    items.delete(el);
    prepareIO?.unobserve(el);
    playIO?.unobserve(el);
  };
}
