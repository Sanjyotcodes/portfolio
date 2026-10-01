import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { ProjectGalaxy } from "@/components/project-galaxy";
import { sortedProjects } from "@/lib/content";
import { projectEdges } from "@/lib/graph";

export const metadata: Metadata = {
  title: "Projects | Sanjyot Deshpande",
  description: "Every project Sanjyot has built, mapped by hardware, software, and the parts and skills they share.",
};

export default function ProjectsPage() {
  const projects = sortedProjects();
  const edges = projectEdges();

  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader
        path="projects"
        title="Project Galaxy"
        intro="Hardware on the left, software on the right, projects that use both in the middle. Traces connect projects that share parts or skills."
      />

      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {/* Desktop: interactive graph */}
          <div className="hidden md:block">
            <ProjectGalaxy projects={projects} edges={edges} />
          </div>

          {/* Mobile: plain list, flagship first */}
          <div className="grid gap-4 md:hidden">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          {/* Full list also on desktop, below the graph, for scanning */}
          <h2 className="mb-6 mt-14 hidden text-xl font-semibold text-text-primary md:block">
            All projects
          </h2>
          <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
