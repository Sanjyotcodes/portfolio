import type { Metadata } from "next";
import Link from "next/link";
import { skills } from "@/data/skills";
import { achievements, leadershipRoles } from "@/data/profile";
import { smallBuilds } from "@/data/small-builds";
import type { Skill } from "@/data/types";
import { PrintButton } from "@/components/print-button";
import { categoryLabel, contact, hardwareProjects, softwareProjects, statusLabel } from "@/lib/content";
import type { Project } from "@/data/types";

export const metadata: Metadata = {
  title: "Recruiter Mode | Sanjyot Deshpande",
  description: "One-page summary of Sanjyot Deshpande: skills, projects, achievements, leadership, education and contact.",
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

function ProjectList({ list }: { list: Project[] }) {
  return (
    <ol className="mt-3 space-y-4">
      {list.map((p) => (
        <li key={p.slug} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h4 className="font-semibold text-text-primary">
              <Link href={`/projects/${p.slug}`} className="hover:text-accent-primary">
                {p.title}
              </Link>
            </h4>
            <span className="text-xs text-text-muted">
              {categoryLabel[p.category]}
              {p.status === "proposal" ? ` · ${statusLabel[p.status]}` : ""}
            </span>
          </div>
          <p className="mt-0.5 text-sm text-text-muted">{p.tagline}</p>
          {p.context && <p className="mt-0.5 text-xs text-text-muted">{p.context}</p>}
          <p className="mt-1 text-xs font-medium text-accent-primary">{p.domains.join(", ")}</p>
        </li>
      ))}
    </ol>
  );
}

export default function RecruiterPage() {

  return (
    <main id="main-content" className="flex flex-col px-4 py-12 sm:px-6 print:py-0">
      <article className="mx-auto w-full max-w-3xl">
        {/* Identity */}
        <header className="border-b border-border pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
                            <h1 className="text-3xl font-bold tracking-tight text-text-primary">{contact.name}</h1>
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
          <h2 id="r-skills" className="text-base font-semibold text-text-primary">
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
          <h2 id="r-projects" className="text-base font-semibold text-text-primary">
            Projects
          </h2>
          <h3 className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Hardware</h3>
          <ProjectList list={hardwareProjects()} />
          <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Software</h3>
          <ProjectList list={softwareProjects()} />
          <p className="mt-4 text-sm text-text-muted">
            <span className="font-medium text-text-primary">Also built: </span>
            {smallBuilds.map((b, i) => (
              <span key={b.title}>
                {b.url ? (
                  <>
                    <a href={b.url} className="text-accent-link hover:underline">
                      {b.title}
                    </a>{" "}
                    (live: {b.url.replace(/^https?:\/\//, "")})
                  </>
                ) : (
                  b.title
                )}
                {i < smallBuilds.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </section>

        {/* Experience and achievements */}
        <section className="border-b border-border py-6" aria-labelledby="r-ach">
          <h2 id="r-ach" className="text-base font-semibold text-text-primary">
            Experience &amp; achievements
          </h2>
          <ul className="mt-3 space-y-3 text-sm">
            {achievements.map((a) => (
              <li key={a.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-semibold text-text-primary">{a.title}</p>
                  <span className="text-xs text-text-muted">{a.when}</span>
                </div>
                <p className="text-text-muted">{a.org}</p>
                <p className="mt-0.5 text-text-muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Leadership */}
        <section className="border-b border-border py-6" aria-labelledby="r-lead">
          <h2 id="r-lead" className="text-base font-semibold text-text-primary">
            Leadership
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {leadershipRoles.map((r) => (
              <li key={r.role + r.when} className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span>
                  <span className="font-semibold text-text-primary">{r.role}</span>
                  <span className="text-text-muted"> · {r.org}</span>
                </span>
                <span className="text-xs text-text-muted">{r.when}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Education */}
        <section className="py-6" aria-labelledby="r-edu">
          <h2 id="r-edu" className="text-base font-semibold text-text-primary">
            Education
          </h2>
          <div className="mt-3 text-sm">
            <p className="font-semibold text-text-primary">DES Pune University</p>
            <p className="text-text-muted">B.Tech, Electronics &amp; Computer Engineering (AI/ML), third year</p>
          </div>
        </section>

        <p className="print:hidden">
          <Link href="/" className="text-sm text-accent-link hover:underline">
            ← Back to the full portfolio
          </Link>
        </p>
      </article>
    </main>
  );
}
