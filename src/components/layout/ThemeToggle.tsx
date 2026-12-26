"use client";
/**
 * ThemeToggle: switches between light (paper) and dark (ink).
 * The boot script in layout.tsx applies the saved or system theme before
 * first paint; this button flips it and remembers the choice.
 */
import { useEffect, useState } from "react";

type Theme = "paper" | "ink";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "ink" ? "ink" : "paper");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "ink" ? "paper" : "ink";
    const root = document.documentElement;
    root.classList.add("cc-theme-switching");
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("cc-theme", next);
    } catch {}
    setTheme(next);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("cc-theme-switching")));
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
