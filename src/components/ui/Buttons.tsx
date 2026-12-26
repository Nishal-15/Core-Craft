/**
 * Buttons. "Book a call" always resolves via bookCallHref:
 * Cal.com section when configured, otherwise the contact section.
 * The secondary CTA is a phone call (CallButton), shown only when a number is set.
 */
import type { ReactNode } from "react";
import { bookCallHref, phoneHref, siteConfig } from "@/site.config";
import { ArrowRight, ArrowUpRight, PhoneIcon } from "./Icons";
import { Magnetic } from "@/components/motion/Magnetic";
import { SectionLink } from "@/components/layout/SectionLink";

export function BookCallButton({ label = "Book a call", magnetic = false, className = "" }: { label?: string; magnetic?: boolean; className?: string }) {
  const btn = (
    <SectionLink href={bookCallHref} className={`btn-primary group ${className}`}>
      {label}
      <ArrowRight className="h-5 w-5 transition-transform duration-[400ms] ease-[var(--ease-machined)] group-hover:translate-x-1" />
    </SectionLink>
  );
  return magnetic ? <Magnetic strength={0.35}>{btn}</Magnetic> : btn;
}

/** Secondary CTA: tap-to-call. Renders nothing until NEXT_PUBLIC_CONTACT_PHONE is set. */
export function CallButton({ className = "" }: { className?: string }) {
  if (!phoneHref) return null;
  return (
    <a href={phoneHref} className={`btn-ghost group ${className}`}>
      <PhoneIcon className="h-4 w-4" />
      <span>
        <span className="sr-only">Call us on </span>
        {siteConfig.phone}
      </span>
    </a>
  );
}

export function ExternalButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary group">
      {children}
      <ArrowUpRight className="h-5 w-5 transition-transform duration-[400ms] ease-[var(--ease-machined)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
