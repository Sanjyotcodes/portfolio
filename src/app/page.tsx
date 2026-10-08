import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { ProjectCard, toCardProject } from "@/components/project-card";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PixelIntro } from "@/components/intro/pixel-intro";
import { HeroScope } from "@/components/hero-scope";
import { RotatingLine } from "@/components/rotating-line";
import { contact, sortedProjects } from "@/lib/content";
import { leadership } from "@/data/profile";
import { smallBuilds } from "@/data/small-builds";

const builds = ["embedded systems", "autonomous robots", "machine-learning models", "IoT devices", "vehicle-safety prototypes"];

export default function Home() {
  const selected = sortedProjects().slice(0, 4).map(toCardProject);

  return (
    <main id="main-content" className="flex flex-col">
      <PixelIntro />

      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid min-h-[78vh] max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:py-20">
          <div>
            <p className="text-sm font-medium text-text-muted">
              Electronics &amp; Computer Engineering (AI/ML) student at DES Pune University
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-text-primary sm:text-7xl">
              Sanjyot Deshpande
            </h1>
            <p className="mt-5 max-w-xl text-xl text-text-muted sm:text-2xl">{contact.tagline}</p>
            <div className="mt-8">
              <RotatingLine items={builds} />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore the project board
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/recruiter"
                className="inline-flex items-center justify-center rounded-lg border border-border-hover bg-bg-surface px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-text-primary"
              >
                Recruiter Mode
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroScope />
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="px-4 py-20 sm:px-6" aria-labelledby="selected">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="selected" className="text-3xl font-semibold tracking-tight text-text-primary">
                Selected work
              </h2>
              <p className="mt-2 text-text-muted">
                Highlights from a wider body of work across embedded systems, robotics, IoT and machine learning,
                with VLSI projects in progress.
              </p>
            </div>
            <Link href="/projects" className="text-sm font-medium text-accent-link hover:underline">
              See the project board
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {selected.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-dashed border-border-hover p-5">
            <p className="text-sm font-medium text-text-primary">Also built</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {smallBuilds.map((b) => (
                <li key={b.title}>
                  {b.url ? (
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-bg-surface px-2.5 py-1 text-sm font-medium text-text-primary ring-1 ring-accent-primary/40 transition-colors hover:ring-accent-primary"
                    >
                      {b.title}
                      <span className="text-xs font-normal text-accent-primary">live app</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-block rounded-md bg-bg-surface px-2.5 py-1 text-sm text-text-muted ring-1 ring-border">
                      {b.title}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-text-muted">
              And more experiments in the{" "}
              <Link href="/hardware-lab" className="font-medium text-accent-link hover:underline">
                hardware
              </Link>{" "}
              and{" "}
              <Link href="/software-lab" className="font-medium text-accent-link hover:underline">
                software
              </Link>{" "}
              labs, and on{" "}
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-link hover:underline">
                GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 border-t border-border px-4 py-20 sm:px-6" aria-labelledby="about-h">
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
            <h2 id="about-h" className="text-3xl font-semibold tracking-tight text-text-primary">
              About
            </h2>
            <p className="mt-4 leading-relaxed text-text-primary/90">
              I&apos;m a third-year Electronics &amp; Computer Engineering student specialising in AI/ML at DES Pune
              University. Most of what I build sits where hardware meets software: sensors feeding machine-learning
              models, microcontrollers driven from phones and game controllers, and robots that find their own way.
              I&apos;m currently working on VLSI and digital design projects.
            </p>

            <div className="mt-6 border-l-2 border-accent-primary pl-4">
              <p className="font-semibold text-text-primary">{leadership.role}</p>
              <p className="text-sm text-text-muted">{leadership.where}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg-surface px-4 py-2 text-sm text-text-primary transition-colors hover:border-border-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg-surface px-4 py-2 text-sm text-text-primary transition-colors hover:border-border-hover"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg-surface px-4 py-2 text-sm text-text-primary transition-colors hover:border-border-hover"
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
