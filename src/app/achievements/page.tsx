import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, SheetHeading } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ZoomImage } from "@/components/zoom-image";
import { achievements, leadershipRoles } from "@/data/profile";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Achievements | Sanjyot Deshpande",
  description:
    "On-Job Training at CIIAR, DES Pune University; consolation prize at Smart India Hackathon 2026 (internal round); founding president of the Robo Club and coordinator at Navonmesh.",
};

export default function AchievementsPage() {
  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader
        no="§ 3 · Record"
        title="Achievements & leadership"
        intro="Research training, a hackathon placing, and the clubs and technical events Sanjyot leads. Certificates open full size; personal identifiers are hidden."
      />

      <div className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <section aria-labelledby="ach-h">
            <SheetHeading no="§ 3.1" id="ach-h" title="Training & awards" />
            <div className="mt-8 space-y-8">
              {achievements.map((a) => (
                <Reveal key={a.id}>
                  <article className="grid gap-8 border border-text-primary bg-bg-surface p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-code">
                        {a.kind} · {a.when}
                      </p>
                      <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.025em] text-text-primary sm:text-3xl">
                        {a.title}
                      </h2>
                      <p className="mt-2 font-medium text-text-primary">{a.org}</p>
                      <p className="mt-4 max-w-xl leading-relaxed text-text-muted">{a.detail}</p>
                      {a.project && (
                        <Link
                          href={`/projects/${a.project.slug}`}
                          className="mt-6 inline-flex items-center gap-1.5 bg-text-primary px-4 py-2 text-sm font-semibold text-bg-surface transition-opacity hover:opacity-85"
                        >
                          See the project: {a.project.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                    {a.certificate && (
                      <figure>
                        <div className="border border-border bg-white p-2">
                          <ZoomImage
                            src={a.certificate.src}
                            alt={a.certificate.alt}
                            width={a.certificate.width}
                            height={a.certificate.height}
                            sizes="(min-width: 768px) 340px, 100vw"
                          />
                        </div>
                        <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                          Certificate · click to enlarge
                        </figcaption>
                      </figure>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="lead-h">
            <SheetHeading
              no="§ 3.2"
              id="lead-h"
              title="Leadership & events"
              intro="Alongside the technical work, Sanjyot leads a student club and has coordinated teams at the university's flagship technical event."
            />
            <ol className="mt-8 border-t border-text-primary">
              {leadershipRoles.map((r) => (
                <li key={r.role + r.when} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
                  <span className="font-mono text-sm text-accent-code">{r.when}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-[-0.015em] text-text-primary">{r.role}</span>
                    <span className="mt-1 block text-text-muted">{r.org}</span>
                    {r.detail && <span className="mt-2 block text-sm text-text-muted">{r.detail}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-text-muted">
              Workshops, club activities and event write-ups are on{" "}
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-text-primary underline underline-offset-4">
                LinkedIn
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
