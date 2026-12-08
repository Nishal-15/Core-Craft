/**
 * Hero: headline + CTAs on the left, "the work, illustrated" on the right.
 * The <h1> is server-rendered and visible at first paint → it is the LCP
 * element. HeroVisual is decorative and animates independently.
 */
import { siteConfig } from "@/site.config";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookCallButton, CallButton } from "@/components/ui/Buttons";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative flex min-h-[88svh] items-center overflow-hidden pb-12 pt-28 md:pb-16">
      <div className="container-grid relative z-10 w-full">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-10">
          <p className="spec">01 / Studio</p>
          <p className="spec hidden md:block">Web studio · {siteConfig.location.city}, IN · 11.0168° N, 76.9558° E</p>
        </div>

        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <SplitReveal
              as="h1"
              id="hero-title"
              className="max-w-[14ch] text-[length:var(--text-display-lg)] leading-[0.95] tracking-[-0.03em]"
            >
              Websites and online stores that <em className="italic">rank on Google</em> and get <em className="italic text-accent">cited by AI</em>.
            </SplitReveal>
            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-md text-base text-fg/85 md:mt-8 md:text-lg">
                We&apos;re a two-person senior studio in Coimbatore. You work directly with the people designing and building your site: fast, structured and made to be found.
              </p>
            </FadeIn>
            <FadeIn className="mt-8 flex flex-wrap gap-3" delay={0.4}>
              <BookCallButton magnetic />
              <CallButton />
            </FadeIn>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-5 md:mt-14">
          <p className="spec">Portfolio sites · Online stores · SEO · GEO</p>
          <p className="spec hidden sm:block" aria-hidden="true">Scroll to refine ↓</p>
        </div>
      </div>
    </section>
  );
}
