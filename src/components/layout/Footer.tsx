/**
 * Footer: compact, plain site footer. Brand + blurb, page links, connect links
 * (email, phone, socials from config when non-empty), then a bottom
 * bar with copyright and round icon buttons.
 */
import { siteConfig, activeSocials, phoneHref, whatsappHref } from "@/site.config";
import { Wordmark } from "@/components/ui/Wordmark";
import { SectionLink } from "./SectionLink";
import { SocialIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

const linkClass = "link-underline text-fg/80 hover:text-fg";
const iconBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-fg hover:text-fg";

export function Footer() {
  const year = new Date().getFullYear();
  const mailto = `mailto:${siteConfig.email}`;
  return (
    <footer className="band relative overflow-hidden pt-12 md:pt-14">
      <div className="container-grid">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Wordmark className="text-2xl" />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Websites and online stores that rank on Google and get cited by AI. Design, development and search visibility for businesses across India and worldwide.
            </p>
          </div>

          <nav aria-label="Footer: pages" className="md:col-span-3 md:col-start-7">
            <p className="spec mb-4">Pages</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
              {[...siteConfig.nav, { label: "Contact", href: "/#contact" }].map((l) => (
                <li key={l.href}>
                  <SectionLink href={l.href} className={linkClass}>
                    {l.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 md:col-start-11">
            <p className="spec mb-4">Connect</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={mailto} className={`${linkClass} inline-flex items-center gap-2`}>
                  <MailIcon />
                  Email
                </a>
              </li>
              {phoneHref && (
                <li>
                  <a href={phoneHref} className={`${linkClass} inline-flex items-center gap-2`}>
                    <PhoneIcon />
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              {whatsappHref && (
                <li>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2`}>
                    <WhatsAppIcon />
                    WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
              {activeSocials.map((s) => (
                <li key={s.icon}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2`}>
                    <SocialIcon name={s.icon} className="h-4 w-4" />
                    {s.label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex gap-3">
            <li>
              <a href={mailto} className={iconBtn}>
                <MailIcon />
                <span className="sr-only">Email us</span>
              </a>
            </li>
            {phoneHref && (
              <li>
                <a href={phoneHref} className={iconBtn}>
                  <PhoneIcon />
                  <span className="sr-only">Call us on {siteConfig.phone}</span>
                </a>
              </li>
            )}
            {whatsappHref && (
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={iconBtn}>
                  <WhatsAppIcon />
                  <span className="sr-only">Chat on WhatsApp (opens in a new tab)</span>
                </a>
              </li>
            )}
            {activeSocials.map((s) => (
              <li key={s.icon}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={iconBtn}>
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                  <span className="sr-only">{s.label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
