"use client";
/**
 * ThemeToggle: switches between light (paper) and dark (ink).
 * The boot script in layout.tsx applies the saved or system theme before
 * first paint; this button flips it and remembers the choice.
 */
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Theme = "paper" | "ink";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "ink" ? "ink" : "paper");
  }, []);

  const apply = (next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("cc-theme", next);
    } catch {}
    flushSync(() => setTheme(next));
  };

  /**
   * Telegram-style switch: the new theme grows as a circle from the button.
   * Uses the View Transitions API; browsers without it, or visitors who
   * prefer reduced motion, get an instant switch.
   */
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "ink" ? "paper" : "ink";
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      root.classList.add("cc-theme-switching");
      apply(next);
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("cc-theme-switching")));
      return;
    }

    // Dark grows from the button (top); light grows back from the exact opposite point (bottom).
    const rect = e.currentTarget.getBoundingClientRect();
    const bx = rect.left + rect.width / 2;
    const by = rect.top + rect.height / 2;
    const x = next === "ink" ? bx : innerWidth - bx;
    const y = next === "ink" ? by : innerHeight - by;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    root.classList.add("cc-theme-switching");
    const transition = document.startViewTransition(() => apply(next));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("cc-theme-switching"));
  };

  const dark = theme === "ink";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === null ? undefined : dark}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-fg ${className}`}
    >
      {/* Sun in dark mode, moon in light mode; both drawn so SSR markup is stable. */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-[18px] w-[18px] ${dark ? "block" : "hidden"}`}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-[18px] w-[18px] ${dark ? "hidden" : "block"}`}>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
