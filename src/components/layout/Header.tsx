"use client";
/**
 * Header: wordmark, primary nav, "Book a call", and a full-screen mobile menu.
 * Gains a solid background + hairline once the page is scrolled (no blur/glass).
 */
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig, bookCallHref } from "@/site.config";
import { Wordmark } from "@/components/ui/Wordmark";
import { ArrowRight } from "@/components/ui/Icons";
import { ThemeToggle } from "./ThemeToggle";
import { SectionLink } from "./SectionLink";

/** Home sections in page order; the one crossing mid-screen is "current". */
const SECTIONS = ["hero", "services", "work", "process", "packages", "about", "insights", "faq", "contact"];

/** Which section the visitor is in: tracked on the home page, the parent on detail pages. */
function useCurrentSection(pathname: string) {
  const [visible, setVisible] = useState("");
  useEffect(() => {
    setVisible("");
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setVisible(e.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);
  return pathname === "/" ? visible : pathname.split("/")[1];
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const current = useCurrentSection(pathname);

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

  const isActive = (href: string) => href === `/#${current}`;

  // Release the scroll lock immediately so the scroll that follows isn't blocked.
  const closeMenu = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-[400ms] ease-[var(--ease-machined)] ${
        scrolled || open ? "border-b border-line bg-card shadow-[0_1px_12px_rgb(0_0_0/0.08)]" : "border-b border-line bg-card"
      }`}
    >
      <div className="container-grid flex h-16 items-center justify-between md:h-20">
        <SectionLink href="/" onClick={closeMenu} className="text-2xl md:text-[1.75rem]" aria-label="Core Craft, home">
          <Wordmark />
        </SectionLink>

        <div className="flex items-center gap-10">
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <SectionLink
                  href={item.href}
                  aria-current={isActive(item.href) ? "true" : undefined}
                  className={`link-underline py-1 text-[0.9375rem] ${isActive(item.href) ? "!bg-[length:100%_1px] text-accent" : "text-fg/75 hover:text-accent"}`}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <SectionLink href={bookCallHref} onClick={closeMenu} className="btn-primary hidden !min-h-10 !px-4 !py-1.5 !text-sm sm:inline-flex">
            Book a call <ArrowRight />
          </SectionLink>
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
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-card md:top-20 lg:hidden"
      >
        <nav aria-label="Mobile" className="container-grid flex min-h-full flex-col justify-between py-10">
          <ul className="space-y-1">
            {[{ label: "Home", href: "/" }, ...siteConfig.nav, { label: "Contact", href: "/#contact" }].map((item) => (
              <li key={item.href} className="border-b border-line">
                <SectionLink
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? "true" : undefined}
                  className="block py-3 font-display text-2xl"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-4">
            <SectionLink href={bookCallHref} onClick={closeMenu} className="btn-primary w-full justify-center">
              Book a call <ArrowRight className="h-5 w-5" />
            </SectionLink>
            <a href={`mailto:${siteConfig.email}`} className="block text-center text-muted">
              {siteConfig.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
