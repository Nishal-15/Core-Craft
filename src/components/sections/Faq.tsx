/**
 * FAQ accordion: native <details>/<summary> (keyboard + screen-reader
 * friendly, works without JS), with CSS height animation where supported.
 * The page that renders it also emits FAQPage JSON-LD from the same data.
 */
import type { Faq as FaqItem } from "@/data/content";
import { Plus } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

export function Faq({ items, title }: { items: FaqItem[]; title?: React.ReactNode }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          id="faq-title"
          title={title ?? <>Questions, <em>answered plainly.</em></>}
        />
          <div className="max-w-4xl border-t border-line">
            {items.map((f) => (
              <details key={f.q} className="faq-item group border-b border-line">
                <summary className="flex items-start justify-between gap-6 py-5 md:py-6">
                  <h3 className="font-sans text-[clamp(1.125rem,1.6vw,1.375rem)] font-medium leading-snug tracking-[-0.01em]">{f.q}</h3>
                  <span className="faq-icon mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line">
                    <Plus />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pr-14 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
      </div>
    </section>
  );
}
