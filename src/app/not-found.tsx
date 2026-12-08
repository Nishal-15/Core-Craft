import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[80vh] items-end pb-20 pt-40">
      <div className="container-grid">
        <p className="spec mb-6">404 / Off the grid</p>
        <h1 className="max-w-[14ch] text-[length:var(--text-display-lg)] leading-[0.92]">
          This page <em className="italic">isn&apos;t here.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted">The link may be old or mistyped. Here&apos;s where most people are heading:</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li><Link href="/" className="btn-ghost">Home <ArrowRight /></Link></li>
          <li><Link href="/work" className="btn-ghost">Work <ArrowRight /></Link></li>
          <li><Link href="/services" className="btn-ghost">Services <ArrowRight /></Link></li>
          <li><Link href="/contact" className="btn-ghost">Contact <ArrowRight /></Link></li>
        </ul>
      </div>
    </section>
  );
}
