import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { categoryLabel, confirmed } from "@/lib/content";

export function ProjectCard({
  project,
  showSpecs,
}: {
  project: Project;
  /** Which spec list to show under the tagline (used on the Lab pages). */
  showSpecs?: "hardware" | "software";
}) {
  const tags = confirmed(project.tags).slice(0, 4);
  const sensors = confirmed(project.hardware?.sensors);
  const actuators = confirmed(project.hardware?.actuators);
  const specs =
    showSpecs === "hardware"
      ? [...sensors, ...actuators]
      : showSpecs === "software"
        ? confirmed([project.software?.mlModel ?? "", ...(project.software?.features ?? [])])
        : [];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors hover:border-accent-primary/40 hover:bg-bg-elevated"
    >
      <div className="flex items-center justify-between gap-3">
        <Badge variant={project.category}>{categoryLabel[project.category]}</Badge>
        {project.priority === 1 && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent-primary">Flagship</span>
        )}
      </div>
      <h3 className="mt-3 font-semibold text-text-primary">
        {project.title}
        <ArrowUpRight
          className="ml-1 inline h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-primary"
          aria-hidden="true"
        />
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{project.tagline}</p>

      {specs.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-border pt-4 font-mono text-xs text-text-muted">
          {specs.map((item) => (
            <li key={item}>
              <span className={showSpecs === "hardware" ? "text-accent-primary" : "text-accent-secondary"}>›</span>{" "}
              {item}
            </li>
          ))}
        </ul>
      )}

      {tags.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      )}
    </Link>
  );
}
