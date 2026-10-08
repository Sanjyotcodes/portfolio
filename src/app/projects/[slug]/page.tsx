import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bug } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project, ProjectSection } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Pending } from "@/components/ui/pending";
import { ProjectCard } from "@/components/project-card";
import { SectionTabs } from "@/components/section-tabs";
import { Diagram, Figures, Snippet, Table } from "@/components/section-blocks";
import { FootballRuleDemo } from "@/components/demos/football-rule";
import { categoryLabel, confirmed, getProject, isPending, statusLabel } from "@/lib/content";
import { relatedProjects } from "@/lib/graph";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Unknown slugs fall through to notFound() below.

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Sanjyot Deshpande`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const links = project.links.filter((l) => !isPending(l.url));
  const related = relatedProjects(project.slug);

  return (
    <main id="main-content" className="flex flex-col">
      <header className="px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.priority === 1 && <Badge variant="hardware">Flagship project</Badge>}
            <Badge variant={project.category}>{categoryLabel[project.category]}</Badge>
            <Badge variant="status">{statusLabel[project.status]}</Badge>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-text-muted">{project.tagline}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Fields">
            {project.domains.map((d) => (
              <li key={d} className="rounded-md bg-bg-elevated px-2 py-0.5 text-xs font-medium text-text-primary">
                {d}
              </li>
            ))}
          </ul>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <div className="min-w-0 space-y-12">
            {project.sections.length > 1 ? (
              <SectionTabs
                items={project.sections.map((s) => ({
                  id: s.id,
                  title: s.title,
                  content:
                    s.id === "debug" ? (
                      <DebugEntries project={project} intro={s.content} />
                    ) : (
                      <SectionBody section={s} />
                    ),
                }))}
              />
            ) : (
              project.sections.map((s) => (
                <section key={s.id} aria-labelledby={`h-${s.id}`}>
                  <h2 id={`h-${s.id}`} className="mb-4 text-xl font-semibold text-text-primary">
                    {s.title}
                  </h2>
                  <SectionBody section={s} />
                </section>
              ))
            )}

            {!project.sections.some((s) => s.id === "debug") && <DebugLog project={project} />}
          </div>

          {/* Spec sheet */}
          <aside aria-label="Specifications" className="lg:sticky lg:top-20 lg:self-start">
            <SpecSheet project={project} />
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border px-4 py-14 sm:px-6" aria-labelledby="related">
          <div className="mx-auto max-w-6xl">
            <h2 id="related" className="mb-6 text-xl font-semibold text-text-primary">
              Connected projects
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(({ project: p, shared }) => (
                <div key={p.slug} className="flex flex-col gap-2">
                  {shared.length > 0 && (
                    <p className="text-xs text-text-muted">
                      Shared field: <span className="font-medium text-text-primary">{shared.join(", ")}</span>
                    </p>
                  )}
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function SectionBody({ section }: { section: ProjectSection }) {
  const hasBlocks = !!(section.diagram || section.table || section.snippets?.length || section.media?.length || section.demo);
  if (isPending(section.content) && !hasBlocks) {
    return (
      <div className="rounded-xl border border-dashed border-border p-8 text-center">
        <Pending label={`${section.title}: write-up in progress`} />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {!isPending(section.content) && (
        <div className="max-w-3xl space-y-4 leading-relaxed text-text-primary/90">
          {section.content.split(/\n{2,}/).map((para, i) =>
            // A paragraph that is itself a placeholder becomes a "coming soon" pill.
            isPending(para) ? (
              <p key={i}>
                <Pending label={pendingLabel(para)} />
              </p>
            ) : (
              <p key={i}>{para}</p>
            )
          )}
        </div>
      )}
      {section.diagram && <Diagram diagram={section.diagram} />}
      {section.demo === "football-rule" && <FootballRuleDemo />}
      {section.table && <Table table={section.table} />}
      {section.media && <Figures media={section.media} />}
      {section.snippets?.map((sn) => <Snippet key={sn.file + sn.code.slice(0, 20)} snippet={sn} />)}
    </div>
  );
}

/** "[PLACEHOLDER — NEED USER INPUT: Accuracy on real samples]" → "Accuracy on real samples: coming soon" */
function pendingLabel(text: string): string {
  const m = text.match(/:\s*([^\]]+)\]/);
  return m ? `${m[1].trim()}: coming soon` : "Details coming soon";
}

/** Standalone debug section for projects without a dedicated "debug" tab. */
function DebugLog({ project }: { project: Project }) {
  // Projects with no debugLog field at all skip the section entirely.
  if (project.debugLog === undefined) return null;

  return (
    <section aria-labelledby="debug-log">
      <h2 id="debug-log" className="mb-4 flex items-center gap-2 text-xl font-semibold text-text-primary">
        <Bug className="h-5 w-5 text-danger" aria-hidden="true" /> Debug log
      </h2>
      <DebugEntries project={project} />
    </section>
  );
}

function DebugEntries({ project, intro }: { project: Project; intro?: string }) {
  const entries = project.debugLog ?? [];
  return (
    <div className="space-y-4">
      {intro && !isPending(intro) && <p className="max-w-3xl text-text-primary/90">{intro}</p>}
      {entries.length === 0 ? (
        <Pending label="Build problems and fixes coming soon" />
      ) : (
        <ol className="space-y-4">
          {entries.map((e, i) => (
            <li key={i} className="rounded-xl border border-border bg-bg-surface p-5 font-mono text-sm">
              <p>
                <span className="text-danger">✗ problem</span>{" "}
                <span className="text-text-primary">{e.problem}</span>
              </p>
              <p className="mt-2">
                <span className="text-accent-code">? cause</span>{" "}
                <span className="text-text-muted">{e.cause}</span>
              </p>
              <p className="mt-2">
                <span className="text-success">✓ fix</span>{" "}
                <span className="text-text-primary">{e.fix}</span>
              </p>
              {e.lesson && (
                <p className="mt-3 border-t border-border pt-3 font-sans text-text-muted">
                  Lesson: {e.lesson}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value?: string | string[] }) {
  if (value === undefined) return null;
  const list = Array.isArray(value) ? value : [value];
  const real = confirmed(list);
  // Empty arrays (e.g. a car with no sensors) are skipped, not shown as pending.
  if (Array.isArray(value) && value.length === 0) return null;

  return (
    <div className="py-3">
      <dt className="text-xs text-text-muted">{label}</dt>
      <dd className="mt-1 text-sm text-text-primary">
        {real.length > 0 ? (
          <ul className="space-y-0.5">
            {real.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        ) : (
          <Pending label="To confirm" />
        )}
      </dd>
    </div>
  );
}

function SpecSheet({ project }: { project: Project }) {
  const hw = project.hardware;
  const sw = project.software;
  return (
    <div className="rounded-xl border border-border bg-bg-surface p-5">
      {hw && (
        <>
          <h2 className="text-sm font-semibold text-accent-primary">Hardware</h2>
          <dl className="divide-y divide-border">
            <SpecRow label="Board" value={hw.board} />
            <SpecRow label="Sensors" value={hw.sensors} />
            <SpecRow label="Actuators" value={hw.actuators} />
            <SpecRow label="Power" value={hw.power} />
            <SpecRow label="Communication" value={hw.communication} />
          </dl>
        </>
      )}
      {sw && (
        <div className={hw ? "mt-5 border-t border-border pt-5" : ""}>
          <h2 className="text-sm font-semibold text-accent-secondary">Software</h2>
          <dl className="divide-y divide-border">
            <SpecRow label="Language" value={sw.language} />
            <SpecRow label="Framework" value={sw.framework} />
            <SpecRow label="Database" value={sw.database} />
            <SpecRow label="AI" value={sw.ai} />
            <SpecRow label="ML model" value={sw.mlModel} />
            <SpecRow label="Features" value={sw.features} />
          </dl>
        </div>
      )}
      {!hw && !sw && <Pending label="Specs coming soon" />}
    </div>
  );
}
