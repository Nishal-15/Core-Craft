/** Services marquee: speeds up with scroll velocity. */
import { Marquee } from "@/components/motion/Marquee";

const items = ["Custom websites", "Full-stack web apps", "UI/UX design", "E-commerce", "Maintenance & SEO", "GEO", "Speed", "Structure", "Craft"];

export function ServiceMarquee() {
  return (
    <section aria-label="What we do" className="relative z-10 border-y border-line bg-base py-4">
      <Marquee speed={36}>
        {items.map((t, i) => (
          <span key={t} className="flex items-center whitespace-nowrap font-display text-[clamp(1.25rem,2.4vw,2rem)] font-medium leading-none">
            <span className={i % 2 ? "text-muted" : ""}>{t}</span>
            <span aria-hidden="true" className="mx-6 inline-block h-2 w-2 rotate-45 border border-muted md:mx-10" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
