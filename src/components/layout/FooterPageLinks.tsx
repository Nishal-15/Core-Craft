"use client";
/**
 * Footer "Pages" list. On the home page, links whose topic has a section on
 * the home page (Services, Work, Process, Packages, Contact → CTA band) become
 * same-page anchors that smooth-scroll up to that section. Everywhere else,
 * and for pages without a home section (About, Insights), they open the page.
 * Same-page "#" links are ignored by RouteTransition, so no wipe plays.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { siteConfig } from "@/site.config";
import { smoothScrollToId } from "./SmoothScroll";

/** Page path → id of the matching section on the home page. */
const HOME_SECTIONS: Record<string, string> = {
  "/services": "services",
  "/work": "work",
  "/process": "process",
  "/packages": "packages",
  "/contact": "cta",
};

const links = [...siteConfig.nav, { label: "Contact", href: "/contact" }];

export function FooterPageLinks({ linkClass }: { linkClass: string }) {
  const onHome = usePathname() === "/";

  const scrollTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!smoothScrollToId(id)) return;
    e.preventDefault();
    e.stopPropagation(); // keep Lenis's own anchor handler from re-targeting the scroll
  };

  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
      {links.map((l) => {
        const sectionId = onHome ? HOME_SECTIONS[l.href] : undefined;
        return (
          <li key={l.href}>
            {sectionId ? (
              <a href={`#${sectionId}`} onClick={scrollTo(sectionId)} className={linkClass}>
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className={linkClass}>
                {l.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
