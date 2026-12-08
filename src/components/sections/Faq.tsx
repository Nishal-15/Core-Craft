/**
 * FAQ accordion: native <details>/<summary> (keyboard + screen-reader
 * friendly, works without JS), with CSS height animation where supported.
 * The page that renders it also emits FAQPage JSON-LD from the same data.
 */
import type { Faq as FaqItem } from "@/data/content";
import { Plus } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

export function Faq({ items, index = "07", title }: { items: FaqItem[]; index?: string; title?: React.ReactNode }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative z-10 bg-base py-20 md:py-28">
      <div className="container-grid">
        <SectionHeader
          index={index}
          label="FAQ"
          id="faq-title"
          title={title ?? <>Questions, <em className="italic">answered plainly.</em></>}
        />
        <div className="grid-12">
          <div className="col-span-12 border-t border-line md:col-span-9 md:col-start-4">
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
      </div>
    </section>
  );
}
