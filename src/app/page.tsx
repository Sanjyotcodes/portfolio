import { ArrowRight, Cpu, Code2, Wrench, Layers } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { deriveStats } from "@/lib/derive-stats";
import { projects } from "@/data/projects";

export default function Home() {
  const stats = deriveStats();

  // Top 4 projects by priority for preview
  const featured = projects
    .filter((p) => p.priority <= 4)
    .sort((a, b) => a.priority - b.priority);

  return (
    <main id="main-content" className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:py-28">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-success animate-pulse" />
          Engineering OS v1.0
        </div>

        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-text-primary">Sanjyot </span>
          <span className="text-accent-primary">Deshpande</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg text-text-muted sm:text-xl">
          Hardware by instinct. Software by intent.
        </p>

        <p className="mt-3 max-w-md text-sm text-text-muted">
          Third-year ECE (AI/ML) · DES Pune University
        </p>

        {/* Derived stats */}
        <div className="mt-12 grid grid-cols-4 gap-5 sm:gap-10">
          <Stat
            icon={<Cpu className="h-5 w-5 text-accent-primary" />}
            label="Projects"
            value={stats.totalProjects}
          />
          <Stat
            icon={<Wrench className="h-5 w-5 text-accent-secondary" />}
            label="Hardware"
            value={stats.hardwareProjects}
          />
          <Stat
            icon={<Code2 className="h-5 w-5 text-accent-code" />}
            label="Software"
            value={stats.softwareProjects}
          />
          <Stat
            icon={<Layers className="h-5 w-5 text-accent-link" />}
            label="Hybrid"
            value={stats.hybridProjects}
          />
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-6 py-3 text-sm font-semibold text-bg-deep transition-opacity hover:opacity-90"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/recruiter"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
          >
            Recruiter Mode
          </Link>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="border-t border-border px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-text-primary sm:text-3xl">
            Featured Projects
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-link hover:underline"
            >
              See all {stats.totalProjects} projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className="text-2xl font-bold text-text-primary">{value}</span>
      <span className="text-xs text-text-muted">{label}</span>
    </div>
  );
}
