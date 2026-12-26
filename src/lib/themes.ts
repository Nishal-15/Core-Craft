/**
 * themes.ts: the two approved palettes. CSS gets them as variables
 * (see globals.css, [data-theme=...]); JS (OG images, browser
 * theme colour) reads them from here. Pick one with siteConfig.theme.
 *
 * Contrast (WCAG AA) checked for every text pairing:
 *   paper:   fg on base 16.6:1 · muted on base 6.1:1 · muted on card 5.4:1
 *            on-accent on accent 6.1:1 · warn on base 5.6:1
 *            band: fg on band 16:1 · accentText on band 5.2:1
 *   ink:     fg on base 15.9:1 · muted on base 7.4:1 · accentText on base 6.3:1
 *            on-accent on accent 5.6:1 · warn on base 9.1:1
 *   emerald: fg on base 15.6:1 · muted on base 7.6:1 · accentText on base 7.1:1
 *            on-accent on accent 5.1:1
 */

export type Palette = {
  base: string;       // page background
  fg: string;         // text
  card: string;       // cards
  line: string;       // borders / hairlines
  muted: string;      // secondary text
  accent: string;     // buttons, large accents
  accentText: string; // small accent text
  onAccent: string;   // text on accent buttons
  warn: string;       // form errors (amber, never red)
  live: string;       // "Live" status dot
  ongoing: string;    // "Ongoing" status dot
  /** Inverse band used for the footer and CTA. */
  band: { base: string; fg: string; card: string; line: string; muted: string; accentText: string; warn: string };
  /** Per-project banner tints (top of the gradient). */
  tints: Record<string, string>;
  /** Poster gradient tints (top of the vertical gradient; fades to near-black). */
  posterTints: Record<string, string>;
  scheme: "light" | "dark";
};

export const themes = {
  /** Warm paper, crimson accent, black footer + CTA band. Editorial, calm, confident. */
  paper: {
    base: "#F4F1EC",
    fg: "#121212",
    card: "#EAE5DC",
    line: "#D9D2C5",
    muted: "#5E5A53",
    accent: "#B3122A",
    accentText: "#B3122A",
    onAccent: "#F4F1EC",
    warn: "#8A5300",
    live: "#2E8B57",
    ongoing: "#C98A12",
    band: { base: "#121212", fg: "#F4F1EC", card: "#1B1B1B", line: "#2E2E2E", muted: "#A8A39B", accentText: "#E35A6C", warn: "#E0A33A" },
    tints: { drkc: "#E2BDB6", "lift-arc": "#E0CBA3", "ahankara-studios": "#C6D1BD" },
    posterTints: { drkc: "#B3122A", "lift-arc": "#C2551B", "ahankara-studios": "#1F5C4A" },
    scheme: "light",
  },
  /** Deep green-black, emerald accent. Established, quiet, reliable. */
  emerald: {
    base: "#0E1211",
    fg: "#EDEBE4",
    card: "#151B19",
    line: "#26302D",
    muted: "#9FA8A3",
    accent: "#1F6F54",
    accentText: "#4FB286",
    onAccent: "#EDEBE4",
    warn: "#E0A33A",
    live: "#4FB286",
    ongoing: "#E0A33A",
    band: { base: "#0A0D0C", fg: "#EDEBE4", card: "#121816", line: "#26302D", muted: "#9FA8A3", accentText: "#4FB286", warn: "#E0A33A" },
    tints: { drkc: "#2B3B35", "lift-arc": "#3A3526", "ahankara-studios": "#1F3A2F" },
    posterTints: { drkc: "#B3122A", "lift-arc": "#C2551B", "ahankara-studios": "#1F5C4A" },
    scheme: "dark",
  },
  /** Dark counterpart of paper: warm charcoal, paper text, crimson accent (the site's dark mode). */
  ink: {
    base: "#141312",
    fg: "#F1EDE6",
    card: "#1E1C1A",
    line: "#312E2A",
    muted: "#A8A299",
    accent: "#C21B33",
    accentText: "#F0707F",
    onAccent: "#F7F4EF",
    warn: "#E0A33A",
    live: "#4CAF7A",
    ongoing: "#E0A33A",
    band: { base: "#0C0B0A", fg: "#F1EDE6", card: "#171513", line: "#2A2724", muted: "#A8A299", accentText: "#F0707F", warn: "#E0A33A" },
    tints: { drkc: "#3A2A28", "lift-arc": "#3A3226", "ahankara-studios": "#25332B" },
    posterTints: { drkc: "#B3122A", "lift-arc": "#C2551B", "ahankara-studios": "#1F5C4A" },
    scheme: "dark",
  },
} satisfies Record<string, Palette>;

export type ThemeName = keyof typeof themes;

import { siteConfig } from "@/site.config";
/** The palette selected in site.config.ts. */
export const palette: Palette = themes[siteConfig.theme];
