/** Services: 4 cards with magnetic hover, cursor-follow glow and tilt. */
import Link from "next/link";
import { services } from "@/data/services";
import { TiltCard } from "@/components/motion/TiltCard";
import { Magnetic } from "@/components/motion/Magnetic";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

export function ServicesGrid({ index = "02" }: { index?: string }) {
  return (
    <section id="services" aria-labelledby="services-title" className="relative z-10 bg-base py-20 md:py-28">
      <div className="container-grid">
        <SectionHeader
          index={index}
          label="Services"
          id="services-title"
          title={
            <>
              Four services. <em className="italic">One standard.</em>
            </>
          }
          intro="Every project gets the same fundamentals: fast pages, clean structure, and content written so search engines and AI assistants can understand it."
        />
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
          {services.map((s, i) => (
            <li key={s.slug}>
              <FadeIn delay={i * 0.06}>
                <Magnetic strength={0.06} className="block w-full">
                  <TiltCard max={5} className="rounded-[16px]">
                    <Link
                      href={`/services/${s.slug}`}
                      className="relative z-10 flex min-h-[14rem] flex-col justify-between rounded-[16px] border border-line bg-card transition-colors duration-[400ms] hover:border-muted/50 p-6"
                    >
                      <div className="flex items-start justify-between">
                        <span className="spec">{s.index} / {s.short}</span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-transform duration-[400ms] group-hover:rotate-45">
                          <ArrowUpRight />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)]">{s.name}</h3>
                        <p className="mt-3 max-w-md text-muted">{s.card}</p>
                      </div>
                    </Link>
                  </TiltCard>
                </Magnetic>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
