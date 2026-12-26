/** Final CTA: huge type, magnetic red button, deep red-black background shift. */
import { BookCallButton, CallButton } from "@/components/ui/Buttons";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { CtaGlow } from "./CtaGlow";

export function FinalCta() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="band relative z-10 overflow-hidden py-24 md:py-32">
      <CtaGlow />
      <div className="container-grid relative">
        <SplitReveal as="h2" id="cta-title" className="max-w-[16ch] text-[length:var(--text-display-xl)] ">
          Let&apos;s build something <em>worth finding.</em>
        </SplitReveal>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base text-fg/85 md:text-lg">
            Book a short call or request a free audit of your current website. Every enquiry receives a personal reply.
          </p>
          <div className="flex flex-wrap gap-3">
            <BookCallButton magnetic />
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}
