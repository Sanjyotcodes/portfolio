import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bug } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project, ProjectSection } from "@/data/types";
import { Pending } from "@/components/ui/pending";
import { ProjectCard } from "@/components/project-card";
import { SectionTabs } from "@/components/section-tabs";
import { Diagram, Figures, Snippet, Table } from "@/components/section-blocks";
import { boardRef, categoryLabel, confirmed, getProject, hardwareProjects, isPending, softwareProjects, statusLabel } from "@/lib/content";
import { toCardProject } from "@/components/project-card";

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
  const sw = project.category === "software";
  const sameBoard = (sw ? softwareProjects() : hardwareProjects()).filter((p) => p.slug !== project.slug).slice(0, 3);
  const ref = boardRef(project);

  return (
    <main id="main-content" className="flex flex-col">
      <header className="px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary">
            <ArrowLeft className="h-3.5 w-3.5" /> All work
          </Link>

          <div className="mt-6 border-y border-text-primary">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-border py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
              <span className={sw ? "text-accent-secondary" : "text-accent-primary"}>
                {ref} · {sw ? "Systems board" : "Project board"}
              </span>
              <span>{categoryLabel[project.category]}</span>
              <span className={project.status === "proposal" ? "text-accent-code" : ""}>{statusLabel[project.status]}</span>
              {project.priority === 1 && <span className="text-accent-code">Flagship</span>}
            </div>
            <div className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
              <div>
                <h1 className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-text-primary sm:text-5xl">{project.title}</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">{project.tagline}</p>
                {project.context && <p className="mt-4 text-sm font-medium text-text-primary">{project.context}</p>}
              </div>
              <div className="lg:text-right">
                <ul className="flex flex-wrap gap-1.5 lg:justify-end" aria-label="Fields">
                  {project.domains.map((d) => (
                    <li key={d} className="border border-border bg-bg-surface px-2 py-0.5 text-xs font-medium text-text-primary">
                      {d}
                    </li>
                  ))}
                </ul>
                {links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 lg:justify-end">
                    {links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-text-primary px-4 py-2 text-sm font-medium text-bg-surface transition-opacity hover:opacity-85"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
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

      {sameBoard.length > 0 && (
        <section className="px-4 pb-20 sm:px-6" aria-labelledby="related">
          <div className="mx-auto max-w-6xl border-t border-text-primary pt-6">
            <h2 id="related" className="mb-6 text-2xl font-bold tracking-[-0.025em] text-text-primary">
              More on the {sw ? "systems" : "project"} board
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sameBoard.map((p) => (
                <ProjectCard key={p.slug} project={toCardProject(p)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function SectionBody({ section }: { section: ProjectSection }) {
  const hasBlocks = !!(section.diagram || section.table || section.snippets?.length || section.media?.length);
  if (isPending(section.content) && !hasBlocks) {
    return (
      <div className="border border-dashed border-border p-8 text-center">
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
            <li key={i} className="border border-border bg-bg-surface p-5 font-mono text-sm">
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
    <div className="border border-text-primary bg-bg-surface p-5">
      <p className="mb-3 border-b border-border pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Specifications</p>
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
