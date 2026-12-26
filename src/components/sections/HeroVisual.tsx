"use client";
/**
 * HeroVisual: how a project runs, as three illustrated scenes (project board,
 * design to code, workspace) that crossfade. Decorative JSX only: no images,
 * generic labels, no numbers that could read as results.
 *
 * Each scene is laid out once on a fixed 560 × 500 canvas and the canvas is
 * scaled to the column (container units), so nothing reflows or overlaps
 * differently at other widths and switching scenes never shifts layout.
 *
 * Auto-advance: 5 s, after any preloader lifts. It stops for the pause button,
 * mouse hover, keyboard focus and a hidden tab, and never runs under reduced
 * motion.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/device";
import { registerReveal } from "@/lib/reveal";
import { isCovered, onCoverLift } from "@/lib/cover";

const WIDTH = 560;
const HEIGHT = 500;
const INTERVAL_MS = 5000;

/* ── Small parts ────────────────────────────────────────────── */

const Panel = ({ className = "", style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) => (
  <div className={`absolute rounded-2xl border border-line shadow-[0_24px_50px_-30px_rgba(18,18,18,0.45)] ${className}`} style={style}>
    {children}
  </div>
);

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="text-[0.65625rem] font-medium uppercase tracking-[0.14em] text-muted">{children}</p>
);

type Tone = "done" | "approved" | "active" | "todo";
function Marker({ tone }: { tone: Tone }) {
  const base = "relative inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px]";
  if (tone === "todo") return <span className={`${base} border-line bg-base`} />;
  if (tone === "active")
    return (
      <span className={`${base} border-accent bg-base`}>
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>
    );
  return (
    <span className={`${base} ${tone === "approved" ? "border-live bg-live" : "border-fg bg-fg"} text-base`}>
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" className="h-2.5 w-2.5">
        <path d="m2 6.5 2.6 2.5L10 3.5" />
      </svg>
    </span>
  );
}

const Pill = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-base px-2.5 py-1 text-[0.71875rem]">{children}</span>
);

const Line = ({ className }: { className: string }) => <span className={`block rounded-full ${className}`} />;

const heroBlock: CSSProperties = { background: "linear-gradient(135deg, color-mix(in srgb, var(--c-accent) 35%, var(--c-card)), var(--c-line))" };

/* ── Scene A: project board ─────────────────────────────────── */

const MILESTONES: { label: string; tone: Tone }[] = [
  { label: "Brief", tone: "done" },
  { label: "Design", tone: "done" },
  { label: "Build", tone: "active" },
  { label: "Launch", tone: "todo" },
];

const DELIVERABLES: { label: string; tone: Tone }[] = [
  { label: "Wireframes & user flow", tone: "done" },
  { label: "UI design · desktop & mobile", tone: "done" },
  { label: "Development", tone: "active" },
  { label: "SEO & GEO setup", tone: "todo" },
];

function ProjectBoard() {
  return (
    <>
      <Panel className="bg-card p-[22px]" style={{ left: 30, top: 80, width: 500 }}>
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow>Client project</Eyebrow>
            <p className="mt-1 text-[1.25rem] font-semibold tracking-[-0.01em]">yourbusiness.com</p>
          </div>
          <Pill>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            In build
          </Pill>
        </div>

        {/* Four equal columns: the line runs from the first marker's centre to the last's. */}
        <div className="relative mt-5">
          <span className="absolute left-[12.5%] right-[12.5%] top-[8px] h-0.5 bg-line" />
          <span className="absolute left-[12.5%] top-[8px] h-0.5 w-1/2 bg-fg" />
          <div className="relative grid grid-cols-4">
            {MILESTONES.map((m) => (
              <div key={m.label} className="flex flex-col items-center">
                <Marker tone={m.tone} />
                <p className={`mt-1.5 text-xs ${m.tone === "active" ? "font-semibold" : m.tone === "todo" ? "text-muted" : ""}`}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <Eyebrow>Deliverables</Eyebrow>
          <div className="mt-2.5 grid gap-2">
            {DELIVERABLES.map((d) => (
              <div key={d.label} className={`flex h-9 items-center gap-3 rounded-xl border bg-base px-3.5 ${d.tone === "active" ? "border-accent" : "border-line"}`}>
                <Marker tone={d.tone} />
                <span className={`text-sm ${d.tone === "active" ? "font-semibold" : d.tone === "todo" ? "text-muted" : ""}`}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* Sits fully above the board, clear of the "In build" pill. */}
      <Panel className="bg-base px-4 py-3" style={{ right: 6, top: 6 }}>
        <Eyebrow>Update</Eyebrow>
        <p className="mt-1.5 flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold">
          <Marker tone="approved" />
          Homepage design approved
        </p>
      </Panel>

      {/* Overlaps only the board's bottom padding, below the last row. */}
      <Panel className="bg-base px-4 py-3" style={{ left: 6, top: 428, width: 230 }}>
        <Eyebrow>Next</Eyebrow>
        <p className="mt-1 text-sm font-semibold">Review call</p>
      </Panel>
    </>
  );
}

/* ── Scene B: design to code ────────────────────────────────── */

const Tag = ({ children }: { children: ReactNode }) => <span className="text-muted">{children}</span>;
const Attr = ({ children }: { children: ReactNode }) => <span className="text-accent-text">{children}</span>;
const Str = ({ children }: { children: ReactNode }) => <span className="text-live">{children}</span>;

function DesignToCode() {
  return (
    <>
      <Panel className="overflow-hidden bg-card" style={{ left: 10, top: 80, width: 370, height: 340 }}>
        <div className="flex h-11 items-center justify-between border-b border-line px-3.5">
          <Eyebrow>Design</Eyebrow>
          <Pill>Hero · Desktop</Pill>
        </div>
        <div className="flex h-full">
          <div className="w-[86px] space-y-2 border-r border-line p-2.5">
            <Eyebrow>Layers</Eyebrow>
            <Line className="h-2 w-[60px] bg-line" />
            <Line className="h-2 w-12 bg-accent/70" />
            <Line className="h-2 w-16 bg-line" />
            <Line className="h-2 w-10 bg-line" />
            <Line className="h-2 w-14 bg-line" />
          </div>
          <div className="flex-1 bg-base p-4">
            <div className="rounded-[10px] border border-line bg-base p-4 outline outline-2 outline-offset-2 outline-accent">
              <Line className="h-1.5 w-10 bg-fg/70" />
              <Line className="mt-3 h-3 w-[82%] bg-fg" />
              <Line className="mt-1.5 h-3 w-[60%] bg-fg" />
              <Line className="mt-3 h-1.5 w-[70%] bg-line" />
              <Line className="mt-3.5 h-[18px] w-[70px] bg-accent" />
              <div className="mt-3.5 h-[86px] rounded-lg" style={heroBlock} />
            </div>
          </div>
        </div>
      </Panel>

      {/* Code editor on the dark band tokens; its height follows the snippet. */}
      <Panel className="band overflow-hidden" style={{ left: 236, top: 188, width: 318 }}>
        <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
          {[0, 1, 2].map((n) => (
            <span key={n} className="h-1.5 w-1.5 rounded-full bg-muted/50" />
          ))}
          <span className="ml-2 font-mono text-[0.6875rem] text-muted">Hero.tsx</span>
        </div>
        <pre className="px-3.5 py-3 font-mono text-[0.71875rem] leading-[1.75]">
          <Tag>{"<section "}</Tag>
          <Attr>className</Attr>=<Str>&quot;hero&quot;</Str>
          <Tag>{">"}</Tag>
          {"\n  "}
          <Tag>{"<h1>"}</Tag>Your business, online<Tag>{"</h1>"}</Tag>
          {"\n  "}
          <Tag>{"<p>"}</Tag>Clear and made to be found<Tag>{"</p>"}</Tag>
          {"\n  "}
          <Tag>{"<Button "}</Tag>
          <Attr>variant</Attr>=<Str>&quot;primary&quot;</Str>
          <Tag>{">"}</Tag>
          {"\n    Get in touch\n  "}
          <Tag>{"</Button>"}</Tag>
          {"\n"}
          <Tag>{"</section>"}</Tag>
        </pre>
      </Panel>

      <Panel className="bg-base px-4 py-3" style={{ left: 190, top: 6 }}>
        <Eyebrow>Handoff</Eyebrow>
        <p className="mt-1.5 flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold">
          <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent text-[0.6875rem] text-on-accent">→</span>
          Design ready for build
        </p>
      </Panel>

      <Panel className="flex items-center gap-2.5 whitespace-nowrap bg-base px-4 py-3.5" style={{ right: 6, top: 436 }}>
        <span className="h-2 w-2 rounded-full bg-live" />
        <span className="text-sm font-semibold">Preview live</span>
        <span className="text-xs text-muted">yourbusiness.com</span>
      </Panel>
    </>
  );
}

/* ── Scene C: workspace ─────────────────────────────────────── */

const TASKS = [
  { label: "Mobile layout", done: true },
  { label: "Contact form", done: true },
  { label: "SEO setup", done: false },
];

function Workspace() {
  return (
    <>
      {/* Laptop */}
      <div className="absolute" style={{ left: 45, top: 100, width: 470 }}>
        <div className="band rounded-b-md rounded-t-2xl p-2.5 shadow-[0_30px_60px_-30px_rgba(18,18,18,0.5)]">
          {/* The screen goes back to the page's own light tokens. */}
          <div data-theme="paper" className="h-[268px] overflow-hidden rounded-lg bg-base text-fg">
            <div className="flex items-center gap-1.5 border-b border-line px-2.5 py-1.5">
              {[0, 1, 2].map((n) => (
                <span key={n} className="h-1.5 w-1.5 rounded-full bg-line" />
              ))}
              <span className="ml-2 rounded-full border border-line px-2.5 text-[0.65625rem] leading-[1.125rem]">yourbusiness.com</span>
            </div>
            <div className="grid grid-cols-[1.2fr_1fr] gap-4 px-5 py-4">
              <div>
                <Line className="h-1.5 w-11 bg-fg/70" />
                <Line className="mt-3 h-3 w-[92%] bg-fg" />
                <Line className="mt-1.5 h-3 w-[70%] bg-fg" />
                <Line className="mt-3 h-1.5 w-[80%] bg-line" />
                <Line className="mt-1.5 h-1.5 w-[64%] bg-line" />
                <Line className="mt-4 h-5 w-20 bg-accent" />
              </div>
              <div className="rounded-[10px]" style={heroBlock} />
            </div>
            <div className="grid grid-cols-3 gap-2.5 px-5">
              <div className="h-14 rounded-lg border border-line bg-card" />
              <div className="h-14 rounded-lg border border-line bg-card" />
              <div className="h-14 rounded-lg border border-dashed border-accent" />
            </div>
          </div>
        </div>
        <div className="-mx-6 h-3 rounded-b-[18px] bg-line shadow-[0_18px_28px_-18px_rgba(18,18,18,0.45)]" />
      </div>

      <Panel className="flex items-center gap-3 bg-base px-4 py-3" style={{ left: 6, top: 34 }}>
        <span className="relative block h-10 w-8 rounded-md border border-line bg-card">
          <Line className="absolute left-1.5 right-1.5 top-2.5 h-1.5 bg-line" />
          <Line className="absolute left-1.5 right-2.5 top-5 h-1 bg-line" />
        </span>
        <span>
          <span className="block text-sm font-semibold">Proposal.pdf</span>
          <span className="mt-0.5 block text-xs text-muted">Scope · Timeline · Quote</span>
        </span>
      </Panel>

      <Panel className="flex items-center gap-3 bg-base px-4 py-3" style={{ right: 6, top: 8 }}>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent text-on-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
            <path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8.5 15l2.5 2 4.5-4" />
          </svg>
        </span>
        <span>
          <Eyebrow>Call booked</Eyebrow>
          <span className="mt-0.5 block text-sm font-semibold">Project kick-off</span>
        </span>
      </Panel>

      <Panel className="border-l-[3px] !border-l-accent bg-card px-4 py-3" style={{ right: 0, top: 368, width: 176 }}>
        <Eyebrow>Today</Eyebrow>
        <div className="mt-2 grid gap-1.5 text-[0.8125rem]">
          {TASKS.map((t) => (
            <p key={t.label} className="flex items-center gap-2">
              <Marker tone={t.done ? "done" : "todo"} />
              <span className={t.done ? "text-muted line-through" : ""}>{t.label}</span>
            </p>
          ))}
        </div>
      </Panel>
    </>
  );
}

/* ── Stage + controls ───────────────────────────────────────── */

const SCENES = [
  { name: "Project board", Scene: ProjectBoard },
  { name: "Design to code", Scene: DesignToCode },
  { name: "Workspace", Scene: Workspace },
];

const controlClass = "inline-flex min-h-8 items-center justify-center rounded-full border text-xs transition-colors duration-300";

export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    let offCover: (() => void) | undefined;
    if (isCovered()) offCover = onCoverLift(() => setReady(true));
    else setReady(true);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      offCover?.();
    };
  }, []);

  const running = ready && !reduced && !userPaused && !hovered && !focused && !tabHidden;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % SCENES.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      if (!el || !contextSafe || prefersReducedMotion()) return;
      return registerReveal(el, {
        prepare: contextSafe(() => gsap.set(el, { opacity: 0, y: 16 })),
        play: contextSafe(() => gsap.to(el, { opacity: 1, y: 0, duration: DURATION.sm, delay: 0.15 })),
      });
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="mx-auto w-full max-w-[580px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <p className="sr-only">
        Illustration of how a project runs: a project board with milestones, a design being turned into code, and a workspace with a proposal and a booked call.
      </p>
      <div aria-hidden="true" className="relative w-full select-none [container-type:inline-size]" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
        <div
          className="absolute left-0 top-0 origin-top-left leading-normal"
          style={{ width: WIDTH, height: HEIGHT, transform: `scale(tan(atan2(100cqw, ${WIDTH}px)))` }}
        >
          {SCENES.map(({ name, Scene }, i) => (
            <div
              key={name}
              data-scene={name}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease-machined)] motion-reduce:transition-none ${
                i === active ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <Scene />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {SCENES.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`${controlClass} px-3 ${i === active ? "border-fg bg-fg text-base" : "border-line text-muted hover:border-muted hover:text-fg"}`}
          >
            {name}
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            className={`${controlClass} w-8 border-line text-muted hover:border-muted hover:text-fg`}
          >
            <svg viewBox="0 0 12 12" fill="currentColor" className="h-3 w-3" aria-hidden="true">
              {userPaused ? <path d="M3 2l7 4-7 4z" /> : <path d="M3 2h2v8H3zM7 2h2v8H7z" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
