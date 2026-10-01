import type { Metadata } from "next";
import Link from "next/link";
import { skills } from "@/data/skills";
import { leadership } from "@/data/profile";
import { smallBuilds } from "@/data/small-builds";
import type { Skill } from "@/data/types";
import { PrintButton } from "@/components/print-button";
import { categoryLabel, confirmed, contact, sortedProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Recruiter Mode | Sanjyot Deshpande",
  description: "One-page summary of Sanjyot Deshpande: skills, projects, education and contact.",
};

const skillGroups: { key: Skill["category"]; label: string }[] = [
  { key: "hardware", label: "Hardware" },
  { key: "language", label: "Languages" },
  { key: "software", label: "Software & ML" },
  { key: "tool", label: "Tools" },
];

const levelLabel: Record<Skill["level"], string> = {
  strong: "strong",
  comfortable: "comfortable",
  learning: "learning",
};

export default function RecruiterPage() {
  const projects = sortedProjects();

  return (
    <main id="main-content" className="flex flex-col px-4 py-12 sm:px-6 print:py-0">
      <article className="mx-auto w-full max-w-3xl">
        {/* Identity */}
        <header className="border-b border-border pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-accent-code print:hidden">~/recruiter</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-text-primary">{contact.name}</h1>
              <p className="mt-1 text-text-muted">{contact.role}</p>
              <p className="mt-2 font-medium text-accent-primary">{contact.tagline}</p>
            </div>
            <PrintButton />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="text-accent-link hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.linkedin} className="text-accent-link hover:underline">
                linkedin.com/in/sanjyot-deshpande-86a69730a
              </a>
            </li>
            <li>
              <a href={contact.github} className="text-accent-link hover:underline">
                github.com/Sanjyotcodes
              </a>
            </li>
          </ul>
        </header>

        {/* Skills */}
        <section className="border-b border-border py-6" aria-labelledby="r-skills">
          <h2 id="r-skills" className="text-sm font-semibold uppercase tracking-wider text-text-muted">
            Skills
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            {skillGroups.map(({ key, label }) => {
              const list = skills.filter((s) => s.category === key);
              if (list.length === 0) return null;
              return (
                <div key={key} className="grid gap-1 sm:grid-cols-[140px_1fr]">
                  <dt className="font-medium text-text-primary">{label}</dt>
                  <dd className="text-text-muted">
                    {list.map((s, i) => (
                      <span key={s.name}>
                        {s.name}
                        <span className="text-xs"> ({levelLabel[s.level]})</span>
                        {i < list.length - 1 && " · "}
                      </span>
                    ))}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Projects */}
        <section className="border-b border-border py-6" aria-labelledby="r-projects">
          <h2 id="r-projects" className="text-sm font-semibold uppercase tracking-wider text-text-muted">
            Projects
          </h2>
          <ol className="mt-3 space-y-4">
            {projects.map((p) => {
              const tags = confirmed(p.tags);
              return (
                <li key={p.slug} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-semibold text-text-primary">
                      <Link href={`/projects/${p.slug}`} className="hover:text-accent-primary">
                        {p.title}
                      </Link>
                    </h3>
                    <span className="text-xs text-text-muted">{categoryLabel[p.category]}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-text-muted">{p.tagline}</p>
                  {tags.length > 0 && (
                    <p className="mt-1 font-mono text-xs text-accent-secondary">{tags.join(" · ")}</p>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-sm text-text-muted">
            <span className="font-medium text-text-primary">Smaller builds: </span>
            {smallBuilds.map((b) => b.title.toLowerCase()).join(" · ")}
          </p>
        </section>

        {/* Leadership */}
        <section className="border-b border-border py-6" aria-labelledby="r-lead">
          <h2 id="r-lead" className="text-sm font-semibold uppercase tracking-wider text-text-muted">
            Leadership
          </h2>
          <div className="mt-3 text-sm">
            <p className="font-semibold text-text-primary">{leadership.role}</p>
            <p className="text-text-muted">{leadership.where}</p>
          </div>
        </section>

        {/* Education */}
        <section className="py-6" aria-labelledby="r-edu">
          <h2 id="r-edu" className="text-sm font-semibold uppercase tracking-wider text-text-muted">
            Education
          </h2>
          <div className="mt-3 text-sm">
            <p className="font-semibold text-text-primary">DES Pune University</p>
            <p className="text-text-muted">B.Tech, Electronics &amp; Computer Engineering (AI/ML), third year</p>
          </div>
        </section>

        <p className="print:hidden">
          <Link href="/" className="text-sm text-accent-link hover:underline">
            ← Back to the full Engineering OS
          </Link>
        </p>
      </article>
    </main>
  );
}
