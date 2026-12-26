"use client";
/**
 * BackButton: returns to the previous page when the visitor came from this
 * site; otherwise (direct visit, search result) goes to the given section.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { ArrowRight } from "./Icons";

export function BackButton({ href, label }: { href: string; label: string }) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    let sameOrigin = false;
    try {
      sameOrigin = !!document.referrer && new URL(document.referrer).origin === location.origin;
    } catch {}
    if (sameOrigin && history.length > 1) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fg/80 transition-colors hover:border-fg hover:text-fg"
    >
      <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
      {label}
    </Link>
  );
}
