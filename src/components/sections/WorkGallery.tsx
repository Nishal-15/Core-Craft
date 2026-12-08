/** Featured work: the projects as small poster cards in a static grid (no scrolling row). */
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { ArrowRight } from "@/components/ui/Icons";
import { SectionHeader } from "./SectionHeader";

export function WorkGallery() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative z-10 bg-base py-20 md:py-28">
      <div className="container-grid">
        <SectionHeader
          index="03"
          label="Selected work"
          id="work-title"
          title={
            <>
              Real clients. <em className="italic">Live sites.</em>
            </>
          }
        />
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectPoster project={p} />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-end text-sm">
          <Link href="/work" className="link-underline inline-flex items-center gap-2 text-fg">
            All work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
