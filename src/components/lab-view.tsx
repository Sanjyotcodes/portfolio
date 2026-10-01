import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/data/types";

export function LabView({
  path,
  title,
  intro,
  projects,
  inventoryTitle,
  inventory,
  accent,
  lab,
}: {
  path: string;
  title: string;
  intro: string;
  projects: Project[];
  inventoryTitle: string;
  inventory: string[];
  accent: string;
  lab: "hardware" | "software";
}) {
  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader path={path} title={title} intro={intro} />
      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} showSpecs={lab} />
            ))}
          </div>
          {inventory.length > 0 && (
            <aside className="self-start rounded-xl border border-border bg-bg-surface p-5 lg:sticky lg:top-20">
              <h2 className="flex items-baseline justify-between font-mono text-xs uppercase tracking-wider text-text-muted">
                {inventoryTitle}
                <span className="tabular-nums text-text-primary">{inventory.length}</span>
              </h2>
              <ul className="mt-4 space-y-1.5 font-mono text-sm text-text-primary">
                {inventory.map((item) => (
                  <li key={item}>
                    <span className={accent}>›</span> {item}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}
