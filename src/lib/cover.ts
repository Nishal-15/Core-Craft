/**
 * cover.ts: tiny event bus for "the screen is covered" moments
 * (preloader and route-transition panel).
 *
 * Why: above-the-fold text is visible in the server HTML so it can be the
 * LCP element. We only play entrance reveals while something covers the
 * screen; then the reveal plays as the cover lifts. On a plain first load
 * with no cover, the text simply stays put: no flash, fast LCP.
 */

type W = Window & { __ccCovered?: boolean };

export const isCovered = () => typeof window !== "undefined" && !!(window as W).__ccCovered;

export function setCovered(v: boolean) {
  if (typeof window === "undefined") return;
  (window as W).__ccCovered = v;
  if (!v) window.dispatchEvent(new Event("cc:cover-lift"));
}

/** Run `fn` when the current cover lifts (once). */
export function onCoverLift(fn: () => void) {
  const handler = () => fn();
  window.addEventListener("cc:cover-lift", handler, { once: true });
  return () => window.removeEventListener("cc:cover-lift", handler);
}
