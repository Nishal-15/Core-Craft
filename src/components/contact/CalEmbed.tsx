/**
 * Cal.com booking. Renders only when siteConfig.cal.link is set
 * ("username/event-slug"). Uses a lazy iframe instead of Cal's script
 * to keep JS off the page. Until then, "Book a call" points at the form.
 */
import { siteConfig } from "@/site.config";
import { DrawLine } from "@/components/motion/DrawLine";

export function CalEmbed() {
  if (!siteConfig.cal.link) return null;
  const src = `https://cal.com/${siteConfig.cal.link}?embed=true&theme=dark&layout=month_view`;
  return (
    <section id="book" aria-labelledby="book-title" className="relative z-10 pb-20 md:pb-28">
      <div className="container-grid">
        <DrawLine />
        <div className="mt-6 mb-10">
          <p className="spec mb-4">Book a call</p>
          <h2 id="book-title" className="text-[length:var(--text-display-sm)]">Pick a time that suits you.</h2>
        </div>
        <div className="overflow-hidden rounded-[16px] border border-line bg-card">
          <iframe src={src} title="Book a call with Core Craft (Cal.com)" loading="lazy" className="h-[720px] w-full" />
        </div>
        <p className="mt-4 text-sm text-muted">
          Calendar not loading?{" "}
          <a href={`https://cal.com/${siteConfig.cal.link}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Open it on Cal.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
