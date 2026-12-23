import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, SheetHeading } from "@/components/page-header";
import { TwoBoards } from "@/components/boards/two-boards";
import { GitHubIcon } from "@/components/icons";
import { LiveLink } from "@/components/live-link";
import { smallBuilds } from "@/data/small-builds";
import type { Project } from "@/data/types";
import { boardRef, contact, hardwareProjects, softwareProjects, statusLabel } from "@/lib/content";
import { boardItems } from "@/lib/boards";

export const metadata: Metadata = {
  title: "Work | Sanjyot Deshpande",
  description:
    "Selected hardware and software projects by Sanjyot Deshpande: hardware as chips on a circuit board, software as modules on a systems board.",
};

function Index({ list, tone }: { list: Project[]; tone: "hw" | "sw" }) {
  return (
    <ol className="mt-6 border-t border-text-primary">
      {list.map((p) => (
        <li key={p.slug} className="border-b border-border">
          <Link
            href={`/projects/${p.slug}`}
            className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 py-5 transition-colors hover:bg-bg-surface sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:px-3"
          >
            <span className={`pt-1 font-mono text-sm ${tone === "hw" ? "text-accent-primary" : "text-accent-secondary"}`}>
              {boardRef(p)}
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-semibold tracking-[-0.01em] text-text-primary">{p.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-text-muted">{p.tagline}</span>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">
                {p.domains.join(" · ")}
              </span>
            </span>
            <span className="flex items-center gap-3 pt-1">
              <span className={`hidden font-mono text-[11px] uppercase tracking-[0.1em] sm:inline ${p.status === "proposal" ? "text-accent-code" : "text-text-muted"}`}>
                {statusLabel[p.status]}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-primary"
                aria-hidden="true"
              />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function ProjectsPage() {
  const { hardware, software, reserved } = boardItems();

  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader
        no="§ 2 · Selected work"
        title="Two boards. One bridge."
        intro="Hardware projects are chips on the circuit board; software projects are modules on the systems board. Hover or tap a block to inspect it. Each one is its own project, and the only cable is real: SEACURE's Arduino talks to its Python model over USB serial."
      />

      <div className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <TwoBoards hardware={hardware} software={software} reserved={reserved} />

          <section className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-10" aria-label="Project index">
            <div>
              <SheetHeading no="§ 2.1" id="hw-index" title="Hardware" />
              <Index list={hardwareProjects()} tone="hw" />
            </div>
            <div>
              <SheetHeading no="§ 2.2" id="sw-index" title="Software" />
              <Index list={softwareProjects()} tone="sw" />
            </div>
          </section>

          <section className="mt-20" aria-labelledby="more-builds">
            <SheetHeading
              no="§ 2.3"
              id="more-builds"
              title="More builds"
              intro="The projects above are highlights. Behind them sit smaller builds and experiments, including these."
            />
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {smallBuilds.map((b) => (
                <li key={b.title} className="border-l-2 border-text-primary pl-4">
                  <p className="font-medium text-text-primary">{b.title}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">{b.domain}</p>
                  <p className="mt-1 text-sm text-text-muted">{b.detail}</p>
                  {b.url && <LiveLink href={b.url} />}
                </li>
              ))}
            </ul>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border border-text-primary px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-text-primary hover:text-bg-surface"
            >
              <GitHubIcon /> More on GitHub
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
