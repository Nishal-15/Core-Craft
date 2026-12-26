/** Featured work: the projects as screenshot cards in a static grid. */
import { projects } from "@/data/projects";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { SectionHeader } from "./SectionHeader";

export function WorkGallery() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative z-10 bg-base py-16 md:py-20">
      <div className="container-grid">
        <SectionHeader
          id="work-title"
          title={
            <>
              Real clients. <em>Live sites.</em>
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
      </div>
    </section>
  );
}
