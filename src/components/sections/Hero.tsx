/**
 * Hero: headline + CTAs on the left, "the work, illustrated" on the right.
 * The <h1> is server-rendered and visible at first paint → it is the LCP
 * element. HeroVisual is decorative and animates independently.
 */
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookCallButton, CallButton } from "@/components/ui/Buttons";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative flex min-h-[88svh] items-center overflow-hidden pb-12 pt-28 md:pb-16">
      <div className="container-grid relative z-10 w-full">
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-7 xl:col-span-6 2xl:col-span-5">
            <SplitReveal
              as="h1"
              id="hero-title"
              className="max-w-[16ch] text-[length:var(--text-display-lg)] xl:max-w-[18ch]"
            >
              Websites and online stores that <em>rank on Google</em> and get <em className="text-accent">cited by AI</em>.
            </SplitReveal>
            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-md text-base text-fg/85 md:mt-8 md:text-lg">
                We design and build fast, well-structured websites and online stores, engineered to rank on Google and to be cited by AI assistants.
              </p>
            </FadeIn>
            <FadeIn className="mt-8 flex flex-wrap gap-3" delay={0.4}>
              <BookCallButton magnetic />
              <CallButton />
            </FadeIn>
          </div>

          <div className="col-span-12 lg:col-span-5 xl:col-span-6 2xl:col-span-7">
            <HeroVisual />
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-5 md:mt-14">
          <p className="spec">UI/UX design · Websites · Online stores · SEO · GEO</p>
          <p className="spec hidden sm:block" aria-hidden="true">Scroll to explore ↓</p>
        </div>
      </div>
    </section>
  );
}
