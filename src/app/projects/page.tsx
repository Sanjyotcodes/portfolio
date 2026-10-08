import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { toCardProject } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { ProjectExplorer } from "@/components/project-board";
import { GitHubIcon } from "@/components/icons";
import { LiveLink } from "@/components/live-link";
import { smallBuilds } from "@/data/small-builds";
import { categoryLabel, contact, sortedProjects } from "@/lib/content";
import { allDomains, projectEdges } from "@/lib/graph";

export const metadata: Metadata = {
  title: "Projects | Sanjyot Deshpande",
  description:
    "Featured projects across embedded systems, robotics, IoT and machine learning, mapped on a circuit board by the fields they share.",
};

export default function ProjectsPage() {
  const projects = sortedProjects().map(toCardProject);

  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader
        title="Project board"
        intro="Featured work, laid out as a circuit board. Each chip is a project; copper traces join projects that share a field."
      />

      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <ProjectExplorer
            projects={projects}
            edges={projectEdges()}
            domains={allDomains().slice(0, 8)}
            reserved={
              projects.some((p) => p.domains.some((d) => d.includes("VLSI")))
                ? undefined
                : { label: "VLSI & digital design", note: "In progress" }
            }
          />

          <section className="mt-16" aria-labelledby="featured">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="featured" className="text-xl font-semibold text-text-primary">
                Project index
              </h2>
              <p className="font-mono text-xs text-text-muted">Ref matches the chip on the board</p>
            </div>
            <ol className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-bg-surface">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 px-4 py-5 transition-colors hover:bg-bg-deep sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:px-6"
                  >
                    <span className="pt-0.5 font-mono text-sm text-accent-code">U{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-text-primary group-hover:text-accent-primary">{p.title}</span>
                      <span className="mt-1 block text-sm text-text-muted">{p.tagline}</span>
                      <span className="mt-2 block text-xs font-medium text-accent-primary">{p.domains.join(" · ")}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="hidden sm:inline-flex">
                        <Badge variant={p.category}>{categoryLabel[p.category]}</Badge>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-primary"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16" aria-labelledby="more-builds">
            <h2 id="more-builds" className="text-xl font-semibold text-text-primary">
              More builds
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-text-muted">
              The projects above are highlights. Behind them sit many smaller builds and experiments, including these.
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {smallBuilds.map((b) => (
                <li key={b.title} className="border-l-2 border-border pl-4">
                  <p className="text-sm font-medium text-text-primary">{b.title}</p>
                  <p className="mt-0.5 text-xs font-medium text-accent-primary">{b.domain}</p>
                  <p className="mt-1 text-sm text-text-muted">{b.detail}</p>
                  {b.url && <LiveLink href={b.url} />}
                </li>
              ))}
            </ul>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-border bg-bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
            >
              <GitHubIcon /> More on GitHub
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
