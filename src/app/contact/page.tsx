import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, phoneHref } from "@/site.config";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { CalEmbed } from "@/components/contact/CalEmbed";
import { DrawLine } from "@/components/motion/DrawLine";

export const metadata: Metadata = buildMetadata({
  title: "Contact: Book a Call or Get a Free Site Audit",
  description:
    "Talk to Core Craft. Book a call or request a free website audit. Based in Coimbatore, working with businesses across India and remotely.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title={
          <>
            Let&apos;s talk about <em>your site.</em>
          </>
        }
        intro={
          <p>
            Ask for a free audit or tell us about your project. One of us (Nishal or Srisakthi) will reply personally, usually within [RESPONSE TIME].
          </p>
        }
      />

      <section aria-label="Contact options" className="relative z-10 pb-20 md:pb-28">
        <div className="container-grid">
          <DrawLine />
          <div className="grid-12 mt-10 gap-y-14">
            <aside className="col-span-12 space-y-10 lg:col-span-4">
              <div>
                <p className="spec mb-3">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="link-underline font-display text-[1.25rem] font-medium leading-tight sm:text-2xl">
                  {siteConfig.email}
                </a>
              </div>
              {phoneHref && (
                <div>
                  <p className="spec mb-3">Phone</p>
                  <a href={phoneHref} className="link-underline font-display text-[1.25rem] font-medium leading-tight sm:text-2xl">
                    {siteConfig.phone}
                  </a>
                </div>
              )}
              <div>
                <p className="spec mb-3">Studio</p>
                <p className="text-lg">
                  {siteConfig.location.city}, {siteConfig.location.region}, {siteConfig.location.country}
                </p>
                <p className="text-muted">Working across India and remotely.</p>
              </div>
              <div>
                <p className="spec mb-3">What happens next?</p>
                <ol className="space-y-3 text-fg/85">
                  <li><span className="spec mr-3 tabular-nums">01</span>We read your message and look at your current site.</li>
                  <li><span className="spec mr-3 tabular-nums">02</span>We reply with first thoughts or your audit.</li>
                  <li><span className="spec mr-3 tabular-nums">03</span>If it&apos;s a fit, we agree scope and a fixed quote.</li>
                </ol>
              </div>
            </aside>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CalEmbed />
    </>
  );
}
