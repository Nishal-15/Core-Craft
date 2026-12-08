/**
 * motion.ts: the ONE easing curve and duration scale used across the site.
 * GSAP, Framer Motion (motion) and CSS all read from here so the motion
 * personality stays consistent ("Machined": precise, confident).
 */

/** cubic-bezier(0.65, 0, 0.35, 1): used everywhere except scrubbed timelines. */
export const EASE_BEZIER = [0.65, 0, 0.35, 1] as const;
export const EASE_CSS = "cubic-bezier(0.65, 0, 0.35, 1)";
/** Registered with GSAP's CustomEase-free form: gsap accepts "machined" after registerEase(). */
export const EASE_GSAP = "machined";
/** Scrubbed (scroll-linked) timelines use linear progress. */
export const EASE_SCRUB = "none";

export const DURATION = {
  xs: 0.2,
  sm: 0.4,
  md: 0.8,
  lg: 1.2,
} as const;

export const STAGGER = 0.06;

/**
 * Cubic-bezier solver so GSAP can use the exact same curve without
 * the CustomEase plugin. Newton-Raphson on x, then evaluate y.
 */
export function bezierEase(p1x: number, p1y: number, p2x: number, p2y: number) {
  const cx = 3 * p1x, bx = 3 * (p2x - p1x) - cx, ax = 1 - cx - bx;
  const cy = 3 * p1y, by = 3 * (p2y - p1y) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    return sy(t);
  };
}

export const machinedEase = bezierEase(...EASE_BEZIER);
