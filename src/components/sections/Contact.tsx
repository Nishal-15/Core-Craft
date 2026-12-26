/** Contact: email, phone (only when set) and the enquiry form, plus the Cal.com embed when configured. */
import { siteConfig, phoneHref, whatsappHref } from "@/site.config";
import { ContactForm } from "@/components/contact/ContactForm";
import { CalEmbed } from "@/components/contact/CalEmbed";
import { SectionHeader } from "./SectionHeader";

const detailClass = "link-underline break-all font-display text-[1rem] font-medium leading-tight sm:text-[1.0625rem]";

export function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="relative z-10 bg-base py-16 md:py-20">
        <div className="container-grid">
          <SectionHeader
            id="contact-title"
            title={
              <>
                Let&apos;s talk about <em>your site.</em>
              </>
            }
            intro="Tell us about your project or request a free audit of your current website. Every enquiry receives a personal reply."
          />
          <div className="grid max-w-5xl gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
            <aside className="space-y-6">
              <div>
                <p className="spec mb-2">Email</p>
                <a href={`mailto:${siteConfig.email}`} className={detailClass}>
                  {siteConfig.email}
                </a>
              </div>
              {phoneHref && (
                <div>
                  <p className="spec mb-2">Phone</p>
                  <a href={phoneHref} className={detailClass}>
                    {siteConfig.phone}
                  </a>
                </div>
              )}
              {whatsappHref && (
                <div>
                  <p className="spec mb-2">WhatsApp</p>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={detailClass}>
                    Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
              <p className="text-[0.9375rem] text-muted">Based in {siteConfig.location.country}. Working with clients across India and remotely.</p>
            </aside>
            <ContactForm />
          </div>
        </div>
      </section>
      <CalEmbed />
    </>
  );
}
