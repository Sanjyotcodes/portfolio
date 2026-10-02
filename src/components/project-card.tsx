import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { SpotlightLink } from "@/components/spotlight-link";

// Kept local (no data imports) so the card can also render inside client components.
const categoryLabel: Record<ProjectCategory, string> = {
  hardware: "Hardware",
  software: "Software",
  hybrid: "Hardware + Software",
};

/** The fields a card needs — small enough to pass to client components. */
export type CardProject = Pick<Project, "slug" | "title" | "short" | "tagline" | "category" | "priority" | "domains">;

export function toCardProject(p: Project): CardProject {
  return { slug: p.slug, title: p.title, short: p.short, tagline: p.tagline, category: p.category, priority: p.priority, domains: p.domains };
}

export function ProjectCard({ project, maxDomains = 4 }: { project: CardProject; maxDomains?: number }) {
  return (
    <SpotlightLink
      href={`/projects/${project.slug}`}
      className="flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors hover:border-border-hover"
    >
      <div className="flex items-center justify-between gap-3">
        <Badge variant={project.category}>{categoryLabel[project.category]}</Badge>
        {project.priority === 1 && <span className="text-xs font-medium text-accent-primary">Flagship project</span>}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug text-text-primary">
        {project.title}
        <ArrowUpRight
          className="ml-1 inline h-4 w-4 text-text-muted transition-transform group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5 group-hover/spot:text-accent-primary"
          aria-hidden="true"
        />
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{project.tagline}</p>

      {project.domains.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Fields">
          {project.domains.slice(0, maxDomains).map((d) => (
            <li key={d} className="rounded-md bg-bg-elevated px-2 py-0.5 text-xs font-medium text-text-primary">
              {d}
            </li>
          ))}
        </ul>
      )}
    </SpotlightLink>
  );
}
