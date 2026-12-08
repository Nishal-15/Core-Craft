/**
 * PosterIcons: the simple white line icons shown on work posters.
 * 24px grid, 1.5 stroke, currentColor (posters set it to white).
 * Keyed by project slug; unknown slugs fall back to the globe.
 */
import type { ReactNode } from "react";

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {children}
  </svg>
);

/** DRKC: a globe (live website). */
const Globe = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
  </Svg>
);

/** Lift Arc: a welding spark (fabrication). */
const Spark = () => (
  <Svg>
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
    <path d="M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    <circle cx="12" cy="12" r="1.5" />
  </Svg>
);

/** Ahankara Studios: a shopping bag (online store). */
const Bag = () => (
  <Svg>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V7a3 3 0 0 1 6 0v1" />
  </Svg>
);

const icons: Record<string, () => ReactNode> = {
  drkc: Globe,
  "lift-arc": Spark,
  "ahankara-studios": Bag,
};

export function PosterIcon({ slug }: { slug: string }) {
  const Icon = icons[slug] ?? Globe;
  return <Icon />;
}
