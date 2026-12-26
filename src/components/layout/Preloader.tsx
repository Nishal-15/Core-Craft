"use client";
/**
 * Preloader: hand-signed "Core Craft" intro on the black band palette.
 * The name is written left to right like a pen signature (SVG mask sweep plus
 * an outline stroke draw, then the fill inks in), followed by a flourish
 * underline and an accent full stop. Whole sequence, exit included, is 2.5 s.
 *
 * Sequence (seconds):
 *   0.00 -> 1.45  pen sweep (mask, power1.inOut) + outline stroke draw
 *   0.00 -> 1.60  counter 000 -> 100
 *   0.75 -> 1.45  fill fades in
 *   1.15 -> 1.60  tagline fades up
 *   1.25 -> 1.75  flourish draws (power2.out)
 *   1.95          cover lifts, group drifts up (0.4 s), panel wipes away -> 2.50
 *
 * Infra contract (do not change):
 * - Markup is server-rendered so it covers the page from the first paint.
 *   An inline <head> script adds `cc-no-preload` to <html> (hiding it before
 *   paint) on repeat visits, other routes, or reduced motion; <noscript>
 *   hides it without JS. The hero headline is painted underneath, so it
 *   remains the LCP element.
 * - Hidden start states come from GSAP, never CSS, so the static HTML
 *   is the complete signature.
 * - Skippable via button, click or any key; scroll is locked while showing;
 *   `cc-preloaded` is stored in sessionStorage on finish.
 */
import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { setCovered } from "@/lib/cover";

const VB_W = 600;
const VB_H = 200;
const MASK_W = 760;

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const uid = useId().replace(/:/g, "");
  const gradId = `pl-grad-${uid}`;
  const maskId = `pl-mask-${uid}`;

  useEffect(() => {
    const el = root.current;
    if (!el || document.documentElement.classList.contains("cc-no-preload")) {
      setDone(true);
      return;
    }
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const counter = { v: 0 };
    let tl: gsap.core.Timeline | null = null;
    let cancelled = false;
    let skipped = false;

    function finish() {
      try { sessionStorage.setItem("cc-preloaded", "1"); } catch {}
      html.style.overflow = "";
      setCovered(false);
      setDone(true);
    }

    function build() {
      const text = el!.querySelector<SVGTextElement>("[data-pl-text]");
      const maskRect = el!.querySelector("[data-pl-maskrect]");
      const flourish = el!.querySelector("[data-pl-flourish]");
      if (!text || !maskRect || !flourish) {
        finish();
        return;
      }
      // Fit the name inside the viewBox.
      try {
        const box = text.getBBox();
        if (box.width > VB_W - 80) text.setAttribute("font-size", String(96 * ((VB_W - 80) / box.width)));
      } catch {}

      gsap.set(text, { fillOpacity: 0, strokeDasharray: 1400, strokeDashoffset: 1400 });
      gsap.set(maskRect, { attr: { x: -MASK_W } });
      gsap.set(flourish, { strokeDashoffset: 1 });

      tl = gsap.timeline({ onComplete: finish });
      tl.to(maskRect, { attr: { x: -20 }, duration: 1.45, ease: "power1.inOut" }, 0)
        .to(text, { strokeDashoffset: 0, duration: 1.45, ease: "power1.inOut" }, 0)
        .to(text, { fillOpacity: 1, duration: 0.7, ease: "machined" }, 0.75)
        .to(counter, {
          v: 100,
          duration: 1.6,
          ease: "machined",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        }, 0)
        .to(flourish, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, 1.25)
        .fromTo(el!.querySelector("[data-pl-tag]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "machined" }, 1.15)
        // Lift the cover as the panel starts leaving so the hero reveal overlaps it.
        .call(() => setCovered(false), [], 1.95)
        .to(el!.querySelector("[data-pl-group]"), { y: -10, opacity: 0, duration: 0.4, ease: "machined" }, 1.95)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: "machined" }, 1.95);
      if (skipped) tl.progress(1);
    }

    // Wait briefly for the signature face so the first frame never uses a fallback.
    const textEl = el.querySelector("[data-pl-text]");
    const family = textEl ? getComputedStyle(textEl).fontFamily : "";
    const fontReady =
      family && document.fonts
        ? Promise.race([
            document.fonts.load(`64px ${family}`),
            new Promise((r) => setTimeout(r, 500)),
          ]).catch(() => undefined)
        : Promise.resolve();
    fontReady.then(() => {
      if (!cancelled) build();
    });

    const skip = () => {
      skipped = true;
      tl?.progress(1);
    };
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("click", skip, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", skip);
      el.removeEventListener("click", skip);
      tl?.kill();
      html.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="preloader band fixed inset-0 z-[110] flex flex-col bg-base p-6 md:p-10"
      role="status"
      aria-label="Loading Core Craft"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="flex items-start justify-between">
        <span className="spec" aria-hidden="true">Design &amp; development studio</span>
        <button type="button" className="spec underline-offset-4 hover:text-fg hover:underline">
          Skip intro
        </button>
      </div>

      <div data-pl-group className="flex flex-1 flex-col items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="block h-auto overflow-visible"
          style={{ width: "min(82vw, 34rem)" }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.88" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-100" y="-60" width="900" height="320">
              <rect data-pl-maskrect x={-20} y={-60} width={MASK_W} height="320" fill={`url(#${gradId})`} />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <text
              data-pl-text
              x={VB_W / 2}
              y="118"
              textAnchor="middle"
              fontSize="96"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth={0.8}
              style={{ fontFamily: "var(--font-signature)" }}
            >
              Core Craft
            </text>
          </g>
          <path
            data-pl-flourish
            className="text-accent"
            d="M 70 168 C 170 180, 270 156, 370 166 S 500 182, 530 168 C 556 156, 566 180, 546 182 C 530 183, 534 164, 568 166"
            stroke="currentColor"
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
          />
        </svg>
        <span data-pl-tag className="spec mt-4 max-w-[22rem] text-center text-muted" aria-hidden="true">
          Websites that rank &amp; get cited by AI
        </span>
      </div>

      <div className="flex items-end justify-between">
        <span className="spec" aria-hidden="true">© {new Date().getFullYear()}</span>
        <span ref={count} className="font-sans text-sm tabular-nums text-muted" aria-hidden="true">
          000
        </span>
      </div>
    </div>
  );
}
