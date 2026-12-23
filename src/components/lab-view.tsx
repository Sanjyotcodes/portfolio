import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { LiveLink } from "@/components/live-link";
import type { Project, SmallBuild } from "@/data/types";

export function LabView({
  no,
  title,
  intro,
  projects,
  inventoryTitle,
  inventory,
  accent,
  smallBuilds = [],
  inProgress,
}: {
  no?: string;
  title: string;
  intro: string;
  projects: Project[];
  inventoryTitle: string;
  inventory: string[];
  accent: string;
  smallBuilds?: SmallBuild[];
  /** Work underway that has no write-up yet. */
  inProgress?: { title: string; detail: string };
}) {
  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader no={no} title={title} intro={intro} />
      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          {inventory.length > 0 && (
            <aside className="self-start border border-border bg-bg-surface p-5 lg:sticky lg:top-20">
              <h2 className="text-sm font-semibold text-text-primary">{inventoryTitle}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-text-primary">
                {inventory.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className={accent} aria-hidden="true">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        {inProgress && (
          <section className="mx-auto mt-14 max-w-6xl" aria-labelledby="in-progress">
            <div className="rounded-xl border border-dashed border-border-hover p-5">
              <h2 id="in-progress" className="text-sm font-semibold text-text-primary">
                In progress: {inProgress.title}
              </h2>
              <p className="mt-1 text-sm text-text-muted">{inProgress.detail}</p>
            </div>
          </section>
        )}

        {smallBuilds.length > 0 && (
          <section className="mx-auto mt-14 max-w-6xl" aria-labelledby="small-builds">
            <h2 id="small-builds" className="text-lg font-semibold text-text-primary">
              More builds
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-text-muted">
              Alongside the highlights above, a selection of smaller builds and experiments.
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {smallBuilds.map((b) => (
                <li key={b.title} className="border-l-2 border-border pl-4">
                  <p className="text-sm font-medium text-text-primary">
                    {b.title}
                    <span className="ml-2 rounded bg-bg-elevated px-1.5 py-0.5 text-[11px] font-medium text-text-muted">
                      {b.domain}
                    </span>
                  </p>
                  <p className="text-sm text-text-muted">{b.detail}</p>
                  {b.url && <LiveLink href={b.url} />}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
