"use client";
/**
 * HeroVisual: "the work, illustrated". A decorative CSS composition (no images,
 * no WebGL): a browser window whose skeleton page assembles block by block,
 * plus two floating cards that illustrate SEO (a search result) and GEO (an AI
 * answer). No numbers, scores or named sources: it only shows what we build.
 *
 * Motion (all skipped for prefers-reduced-motion, which gets the final state):
 *  - Assemble: registered with registerReveal, so it plays as the preloader
 *    lifts / on arrival below the fold, and is left static when it is simply
 *    on screen at load. Without JS the markup is already the final state.
 *  - Idle float: slow yoyo on each layer.
 *  - Pointer parallax (fine pointers only): browser ±4px, floating cards ±8px.
 * Layers: [data-hv-par] wrappers take parallax, [data-hv-float] take the idle
 * float, and the visible elements take the entrance, so the tweens never fight.
 */
import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";
import { DURATION } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";

const PARALLAX_BROWSER = 4;
const PARALLAX_CARDS = 8;
const BLOCK_STAGGER = 0.09; // 9 blocks → 0.72s of stagger, ~1.25s end to end

const SHADOW_BROWSER = "shadow-[0_28px_70px_-30px_rgba(18,18,18,0.5)]";
const SHADOW_CARD = "shadow-[0_18px_44px_-22px_rgba(18,18,18,0.5)]";

export function HeroVisual({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (!el || !contextSafe || prefersReducedMotion()) return;

      const frame = el.querySelector<HTMLElement>("[data-hv-frame]");
      const blocks = gsap.utils.toArray<HTMLElement>("[data-hv-block]", el);
      const cards = gsap.utils.toArray<HTMLElement>("[data-hv-card]", el);

      // ── Assemble: a site being built, then the two cards land ──
      const unregister = registerReveal(el, {
        prepare: contextSafe(() => {
          gsap.set(frame, { opacity: 0, scale: 0.97 });
          gsap.set(blocks, { opacity: 0, y: 12 });
          gsap.set(cards, { opacity: 0, y: 18, scale: 0.96 });
        }),
        play: contextSafe(() => {
          gsap
            .timeline()
            .to(frame, { opacity: 1, scale: 1, duration: DURATION.sm })
            .to(blocks, { opacity: 1, y: 0, duration: DURATION.sm, stagger: BLOCK_STAGGER }, 0.15)
            .to(cards, { opacity: 1, y: 0, scale: 1, duration: DURATION.sm, stagger: 0.15 }, 0.75);
        }),
      });

      // ── Idle float + pointer parallax (motion-OK only) ──
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-hv-float]", el).forEach((layer, i) => {
          gsap.to(layer, { y: i === 0 ? -6 : 7, duration: 3.4 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      });
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-hv-par]", el).map((layer) => {
          const range = layer.dataset.hvPar === "browser" ? PARALLAX_BROWSER : PARALLAX_CARDS;
          return {
            range,
            x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
            y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
          };
        });
        const onMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          layers.forEach((l) => {
            l.x(nx * l.range);
            l.y(ny * l.range);
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => {
        unregister();
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} aria-hidden="true" className={`relative mx-auto w-full max-w-[360px] px-3 pb-8 pt-5 md:max-w-[560px] md:px-8 md:pb-10 md:pt-6 ${className}`}>
      {/* Browser window */}
      <div data-hv-par="browser">
        <div data-hv-float>
          <div data-hv-frame className={`overflow-hidden rounded-[14px] border border-line bg-card ${SHADOW_BROWSER}`}>
            {/* Top bar: dots + address pill */}
            <div className="flex items-center gap-3 border-b border-line px-3 py-2.5">
              <span className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-muted/40" />
                <span className="h-2 w-2 rounded-full bg-muted/40" />
                <span className="h-2 w-2 rounded-full bg-muted/40" />
              </span>
              <span className="rounded-full border border-line bg-base px-3 py-0.5 text-[0.625rem] leading-4 text-muted md:text-[0.6875rem]">yourbusiness.com</span>
            </div>

            {/* Skeleton page */}
            <div className="space-y-3.5 p-4 md:space-y-4 md:p-5">
              <div data-hv-block className="flex items-center justify-between">
                <span className="h-2.5 w-12 rounded-full bg-fg/80" />
                <span className="flex gap-2">
                  <span className="h-1.5 w-7 rounded-full bg-line" />
                  <span className="h-1.5 w-7 rounded-full bg-line" />
                  <span className="h-1.5 w-7 rounded-full bg-line" />
                </span>
              </div>
              <div className="space-y-2 pt-1">
                <div data-hv-block className="h-4 w-4/5 rounded bg-fg md:h-5" />
                <div data-hv-block className="h-4 w-3/5 rounded bg-fg md:h-5" />
              </div>
              <div data-hv-block className="h-2 w-2/5 rounded-full bg-muted/50" />
              <div data-hv-block className="h-6 w-20 rounded-full bg-accent" />
              <div
                data-hv-block
                className="h-24 rounded-lg md:h-32"
                style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--c-accent) 35%, var(--c-card)), var(--c-line))" }}
              />
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((n) => (
                  <div key={n} data-hv-block className="h-11 rounded-md border border-line bg-base md:h-14" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search result card (SEO), top-right, overlapping the browser edge */}
      <div data-hv-par="cards" className="absolute -right-1 top-0 w-[62%] md:-right-2 md:w-[52%]">
        <div data-hv-float>
          <div data-hv-card className={`rounded-xl border border-line bg-card p-3 ${SHADOW_CARD}`}>
            <p className="text-[0.5625rem] uppercase tracking-[0.14em] text-muted">Search</p>
            <p className="mt-1.5 text-[0.625rem] text-muted">yourbusiness.com › services</p>
            <p className="mt-0.5 text-[0.75rem] font-medium leading-snug text-accent-text md:text-[0.8125rem]">Your Business — Websites in Coimbatore</p>
            <span className="mt-2 block h-1.5 w-full rounded-full bg-line" />
          </div>
        </div>
      </div>

      {/* AI answer card (GEO), bottom-left, overlapping the browser edge */}
      <div data-hv-par="cards" className="absolute -left-1 bottom-0 w-[58%] md:-left-2 md:w-[48%]">
        <div data-hv-float>
          <div data-hv-card className={`rounded-xl border border-line bg-card p-3 ${SHADOW_CARD}`}>
            <p className="flex items-center gap-1.5 text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5 text-accent" aria-hidden="true">
                <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" />
              </svg>
              AI answer
            </p>
            <div className="mt-2 space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-line" />
              <span className="block h-1.5 w-11/12 rounded-full bg-line" />
              <span className="block h-1.5 w-2/3 rounded-full bg-line" />
            </div>
            <span className="mt-2.5 inline-block rounded-full border border-line px-2 py-0.5 text-[0.5625rem] text-muted">Source: yourbusiness.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
