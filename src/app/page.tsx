import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Cpu, Layers, Mail } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { contact, sortedProjects } from "@/lib/content";
import { leadership } from "@/data/profile";

// What the work spans: described, never counted.
const focus = [
  { icon: Cpu, label: "Embedded systems", tone: "text-accent-primary" },
  { icon: BrainCircuit, label: "Machine learning", tone: "text-accent-code" },
  { icon: Layers, label: "Full-stack apps", tone: "text-accent-secondary" },
];

export default function Home() {
  const selected = sortedProjects().slice(0, 4);

  return (
    <main id="main-content" className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:py-28">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-text-muted">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-success" aria-hidden="true" />
          Engineering OS v1.0
        </div>

        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-text-primary">Sanjyot </span>
          <span className="text-accent-primary">Deshpande</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg text-text-muted sm:text-xl">{contact.tagline}</p>
        <p className="mt-3 max-w-md text-sm text-text-muted">{contact.role}</p>

        <ul className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Areas of work">
          {focus.map(({ icon: Icon, label, tone }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-4 py-2 text-sm text-text-primary"
            >
              <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-6 py-3 text-sm font-semibold text-bg-deep transition-opacity hover:opacity-90"
          >
            View projects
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

      {/* Selected work */}
      <section className="border-t border-border px-4 py-16 sm:px-6" aria-labelledby="selected">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 id="selected" className="text-2xl font-bold text-text-primary sm:text-3xl">
              Selected work
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-link hover:underline"
            >
              All projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 border-t border-border px-4 py-16 sm:px-6" aria-labelledby="about-h">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[160px_1fr] md:items-start">
          <Image
            src="/images/sanjyot.jpg"
            alt="Sanjyot Deshpande"
            width={400}
            height={400}
            sizes="160px"
            className="h-40 w-40 rounded-xl border border-border object-cover"
          />
          <div className="max-w-2xl">
            <h2 id="about-h" className="text-2xl font-bold text-text-primary sm:text-3xl">
              About
            </h2>
            <p className="mt-4 leading-relaxed text-text-primary/90">
              I&apos;m a third-year Electronics &amp; Computer Engineering student specialising in AI/ML at DES Pune
              University. Most of what I build sits where hardware meets software: sensors feeding machine-learning
              models, microcontrollers driven from phones and game controllers, and full-stack apps with an AI layer.
            </p>

            <div className="mt-6 rounded-xl border border-border bg-bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">Leadership</p>
              <p className="mt-1.5 font-semibold text-text-primary">{leadership.role}</p>
              <p className="text-sm text-text-muted">{leadership.where}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
              >
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
