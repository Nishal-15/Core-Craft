"use client";
/**
 * Header: wordmark, primary nav, "Book a call", and a full-screen mobile menu.
 * Gains a solid background + hairline once the page is scrolled (no blur/glass).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig, bookCallHref } from "@/site.config";
import { Wordmark } from "@/components/ui/Wordmark";
import { ArrowRight } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation; Escape closes and returns focus.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-[400ms] ease-[var(--ease-machined)] ${
        scrolled || open ? "border-b border-line bg-base" : "border-b border-transparent"
      }`}
    >
      <div className="container-grid flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="text-2xl md:text-[1.75rem]" aria-label="Core Craft, home">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-underline py-1 text-[0.9375rem] ${isActive(item.href) ? "text-fg" : "text-muted hover:text-fg"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href={bookCallHref} className="btn-ghost hidden !min-h-10 !px-4 !py-1.5 !text-sm sm:inline-flex">
            Book a call <ArrowRight />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-fg transition-transform duration-[400ms] ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-fg transition-transform duration-[400ms] ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-base md:top-20 lg:hidden"
      >
        <nav aria-label="Mobile" className="container-grid flex min-h-full flex-col justify-between py-10">
          <ul className="space-y-1">
            {[{ label: "Home", href: "/" }, ...siteConfig.nav, { label: "Contact", href: "/contact" }].map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} className="flex items-baseline justify-between py-4 font-display text-3xl">
                  {item.label}
                  <span className="spec">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-4">
            <Link href={bookCallHref} className="btn-primary w-full justify-center">
              Book a call <ArrowRight className="h-5 w-5" />
            </Link>
            <a href={`mailto:${siteConfig.email}`} className="block text-center text-muted">
              {siteConfig.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
