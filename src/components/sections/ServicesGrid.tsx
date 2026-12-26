/** Services: one card per service (magnetic hover, glow, tilt) plus a closing audit card. */
import Link from "next/link";
import { services } from "@/data/services";
import { bookCallHref } from "@/site.config";
import { TiltCard } from "@/components/motion/TiltCard";
import { Magnetic } from "@/components/motion/Magnetic";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SectionLink } from "@/components/layout/SectionLink";
import { SectionHeader } from "./SectionHeader";

export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          id="services-title"
          title={
            <>
              Five services. <em>One standard.</em>
            </>
          }
          intro="Every project gets the same fundamentals: fast pages, clean structure, and content written so search engines and AI assistants can understand it."
        />
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <FadeIn delay={i * 0.06} className="h-full">
                <Magnetic strength={0.06} className="block h-full w-full">
                  <TiltCard max={5} className="h-full rounded-[16px]">
                    <Link
                      href={`/services/${s.slug}`}
                      className="relative z-10 flex h-full min-h-[11rem] flex-col justify-between rounded-[16px] border border-line bg-card transition-colors duration-[400ms] hover:border-muted/50 p-6"
                    >
                      <div className="flex items-start justify-end">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-transform duration-[400ms] group-hover:rotate-45">
                          <ArrowUpRight />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.625rem)]">{s.name}</h3>
                        <p className="mt-3 max-w-md text-muted">{s.card}</p>
                      </div>
                    </Link>
                  </TiltCard>
                </Magnetic>
              </FadeIn>
            </li>
          ))}
          <li>
            <FadeIn delay={services.length * 0.06} className="h-full">
              <SectionLink
                href={bookCallHref}
                className="group flex h-full min-h-[11rem] flex-col justify-between rounded-[16px] border border-dashed border-line p-6 transition-colors duration-[400ms] hover:border-muted"
              >
                <div className="flex items-start justify-end">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-transform duration-[400ms] group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.625rem)]">Not sure where to start?</h3>
                  <p className="mt-3 max-w-md text-muted">Request a free audit and we will recommend the right next step.</p>
                </div>
              </SectionLink>
            </FadeIn>
          </li>
        </ul>
      </div>
    </section>
  );
}
