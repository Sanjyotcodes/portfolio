import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import type { Project, SmallBuild } from "@/data/types";

export function LabView({
  path,
  title,
  intro,
  projects,
  inventoryTitle,
  inventory,
  accent,
  lab,
  smallBuilds = [],
}: {
  path: string;
  title: string;
  intro: string;
  projects: Project[];
  inventoryTitle: string;
  inventory: string[];
  accent: string;
  lab: "hardware" | "software";
  smallBuilds?: SmallBuild[];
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

        {smallBuilds.length > 0 && (
          <section className="mx-auto mt-14 max-w-6xl" aria-labelledby="small-builds">
            <h2 id="small-builds" className="text-lg font-semibold text-text-primary">
              Smaller builds
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {smallBuilds.map((b) => (
                <li key={b.title} className="border-l-2 border-border pl-4">
                  <p className="text-sm font-medium text-text-primary">{b.title}</p>
                  <p className="text-sm text-text-muted">{b.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
