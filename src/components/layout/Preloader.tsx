"use client";
/**
 * Preloader: "Core Craft" wordmark mask reveal with a 0-100 counter.
 * Under 1.6 s, skippable (button, click, any key), once per session, home only.
 *
 * Its markup is server-rendered so it covers the page from the first paint.
 * An inline <head> script adds `cc-no-preload` to <html> (hiding it before
 * paint) on repeat visits, other routes, or with reduced motion; <noscript>
 * hides it without JS. The hero headline is painted underneath it, so it
 * still counts as the LCP element.
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { setCovered } from "@/lib/cover";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || document.documentElement.classList.contains("cc-no-preload")) {
      setDone(true);
      return;
    }
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const counter = { v: 0 };

    const tl = gsap.timeline({
      onComplete: finish,
    });
    tl.from(el.querySelectorAll("[data-pl-letter]"), { yPercent: 110, duration: 0.8, stagger: 0.03 }, 0)
      .to(counter, {
        v: 100,
        duration: 1.0,
        ease: "machined",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      }, 0)
      .from(el.querySelector("[data-pl-dot]"), { scale: 0, duration: 0.4 }, 0.7)
      // Lift the cover as the panel starts leaving so the hero reveal overlaps it.
      .call(() => setCovered(false), [], 1.05)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.5 }, 1.05);

    function finish() {
      try { sessionStorage.setItem("cc-preloaded", "1"); } catch {}
      html.style.overflow = "";
      setCovered(false);
      setDone(true);
    }
    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    el.addEventListener("click", skip, { once: true });
    return () => {
      window.removeEventListener("keydown", skip);
      tl.kill();
      html.style.overflow = "";
    };
  }, []);

  if (done) return null;

  const letters = "Core Craft".split("");
  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[110] flex flex-col justify-between bg-base p-6 md:p-10"
      role="status"
      aria-label="Loading Core Craft"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="flex justify-between">
        <span className="spec">Coimbatore · India</span>
        <button type="button" className="spec underline-offset-4 hover:text-fg hover:underline">
          Skip intro
        </button>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p className="font-display text-[clamp(3rem,12vw,11rem)] leading-[0.9] tracking-[-0.03em]" aria-hidden="true">
          <span className="inline-flex overflow-clip pb-[0.06em]">
            {letters.map((l, i) => (
              <span key={i} data-pl-letter className="inline-block whitespace-pre">
                {l}
              </span>
            ))}
            <span data-pl-dot className="inline-block text-accent">.</span>
          </span>
        </p>
        <span ref={count} className="font-sans text-sm tabular-nums text-muted" aria-hidden="true">
          000
        </span>
      </div>
    </div>
  );
}
