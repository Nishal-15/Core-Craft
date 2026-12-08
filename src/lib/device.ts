/**
 * device.ts: capability checks that decide how much motion a visitor gets.
 * All functions are client-only; call them inside effects.
 */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/** Desktop motion: pinning, horizontal scroll, magnetic effects, custom cursor. */
export const DESKTOP_MOTION_QUERY = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
