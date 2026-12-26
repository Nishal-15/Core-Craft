"use client";
/**
 * SectionLink: every link to a home-page section ("/#id") or to the top ("/").
 * On the home page it smooth-scrolls, updates the URL hash and moves focus to
 * the section. Anywhere else it is a normal link (RouteTransition handles it).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { smoothScrollToId } from "./SmoothScroll";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function goToSection(id: string) {
  history.replaceState(null, "", id ? `/#${id}` : "/");
  smoothScrollToId(id);
  const target = document.getElementById(id || "main");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function SectionLink({ href, onClick, ...rest }: Props) {
  const onHome = usePathname() === "/";

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e); // e.g. the mobile menu closes and releases its scroll lock first
    if (!onHome || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = href.split("#")[1] ?? "";
    if (id && !document.getElementById(id)) return;
    e.preventDefault();
    e.stopPropagation(); // keep Lenis's own anchor handler from re-targeting the scroll
    requestAnimationFrame(() => goToSection(id));
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
