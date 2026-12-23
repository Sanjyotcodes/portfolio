import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PixelIntro } from "@/components/intro/pixel-intro";
import { HeroVisual } from "@/components/hero/hero-visual";
import { RotatingLine } from "@/components/rotating-line";
import { TwoBoards } from "@/components/boards/two-boards";
import { SheetHeading } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ZoomImage } from "@/components/zoom-image";
import { contact } from "@/lib/content";
import { boardItems, sceneChips } from "@/lib/boards";
import { achievements, leadershipRoles } from "@/data/profile";
import { smallBuilds } from "@/data/small-builds";

const builds = [
  "embedded systems",
  "autonomous robots",
  "vehicle-safety prototypes",
  "machine-learning models",
  "database-backed web apps",
];

const facts: { k: string; v: string }[] = [
  { k: "Programme", v: "B.Tech ECE (AI/ML), third year" },
  { k: "University", v: "DES Pune University" },
  { k: "Hardware", v: "Arduino · ESP32 · sensors · robotics" },
  { k: "Software", v: "Python · ML · SQL · Flask · React" },
  { k: "Leadership", v: "Founding President, Robo Club" },
];

export default function Home() {
  const { hardware, software, reserved } = boardItems();

  return (
    <main id="main-content" className="flex flex-col">
      <PixelIntro />

      {/* § 1 Hero */}
      <section className="px-4 sm:px-6" aria-labelledby="hero-name">
        <div className="mx-auto grid max-w-6xl items-center gap-10 py-12 lg:min-h-[82vh] lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:py-16">
          <div>
            <p className="sheet-no">§ 1 · Engineering portfolio</p>
            <h1
              id="hero-name"
              className="mt-4 text-[clamp(3.2rem,9vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-text-primary"
            >
              Sanjyot
              <br />
              Deshpande
            </h1>
            <p className="mt-6 text-xl text-text-muted sm:text-2xl">
              Hardware by instinct. <span className="text-text-primary">Software by intent.</span>
            </p>
            <div className="mt-6">
              <RotatingLine items={builds} />
            </div>
            <p className="mt-6 max-w-xl leading-relaxed text-text-muted">
              Electronics &amp; Computer Engineering (AI/ML) student at DES Pune University. I build the circuits and the
              code around them, from sensor fusion on an Arduino Mega to explainable machine-learning apps, and I lead the
              university&apos;s Robo Club.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#boards"
                className="inline-flex items-center justify-center gap-2 bg-text-primary px-6 py-3 text-sm font-semibold text-bg-surface transition-opacity hover:opacity-85"
              >
                See the two boards <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/recruiter"
                className="inline-flex items-center justify-center border border-text-primary px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-text-primary hover:text-bg-surface"
              >
                Recruiter Mode
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <HeroVisual chips={sceneChips()} />
          </div>
        </div>

        {/* Key facts, like a datasheet's feature row */}
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px border-y border-text-primary bg-border md:grid-cols-5">
          {facts.map((f) => (
            <div key={f.k} className="bg-bg-deep px-3 py-4 last:col-span-2 sm:px-4 md:last:col-span-1">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-text-muted">{f.k}</dt>
              <dd className="mt-1.5 text-sm font-medium text-text-primary">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* § 2 Two boards */}
      <section id="boards" className="scroll-mt-16 px-4 pb-8 pt-20 sm:px-6" aria-labelledby="boards-h">
        <div className="mx-auto max-w-6xl">
          <SheetHeading
            no="§ 2 · Selected work"
            id="boards-h"
            title="Two boards. One bridge."
            intro="Hardware projects sit on the circuit board, software projects on the systems board. Each block is a separate project; the one cable between them is real."
            aside={
              <Link href="/projects" className="inline-flex items-center gap-1 text-sm font-medium text-text-primary underline-offset-4 hover:underline">
                Full project index <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-8">
            <TwoBoards hardware={hardware} software={software} reserved={reserved} />
          </div>
          <Reveal className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Also built</span>
            {smallBuilds.map((b) =>
              b.url ? (
                <a
                  key={b.title}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-accent-secondary font-medium text-text-primary hover:text-accent-secondary"
                >
                  {b.title} <span className="font-mono text-[10px] text-accent-secondary">LIVE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span key={b.title} className="text-text-muted">
                  {b.title}
                </span>
              )
            )}
          </Reveal>
        </div>
      </section>

      {/* § 3 Achievements and leadership */}
      <section className="px-4 py-20 sm:px-6" aria-labelledby="record-h">
        <div className="mx-auto max-w-6xl">
          <SheetHeading
            no="§ 3 · Record"
            id="record-h"
            title="Achievements & leadership"
            intro="Research training, a hackathon placing, and the clubs and events Sanjyot runs."
            aside={
              <Link href="/achievements" className="inline-flex items-center gap-1 text-sm font-medium text-text-primary underline-offset-4 hover:underline">
                All achievements <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <article className="grid h-full gap-5 border border-text-primary bg-bg-surface p-5 sm:grid-cols-[150px_minmax(0,1fr)]">
                  {a.certificate && (
                    <div className="border border-border bg-white p-1.5">
                      <ZoomImage
                        src={a.certificate.src}
                        alt={a.certificate.alt}
                        width={a.certificate.width}
                        height={a.certificate.height}
                        sizes="150px"
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-code">
                      {a.kind} · {a.when}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.02em] text-text-primary">{a.title}</h3>
                    <p className="mt-1 text-sm font-medium text-text-primary">{a.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{a.detail}</p>
                    {a.project && (
                      <Link
                        href={`/projects/${a.project.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-text-primary underline-offset-4 hover:underline"
                      >
                        Project: {a.project.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="border border-text-primary bg-bg-surface">
              <p className="border-b border-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                Leadership & event coordination
              </p>
              <ol className="divide-y divide-border">
                {leadershipRoles.map((r) => (
                  <li key={r.role + r.when} className="grid gap-1 px-5 py-4 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-6">
                    <span className="font-mono text-sm text-accent-code">{r.when}</span>
                    <span>
                      <span className="block font-semibold text-text-primary">{r.role}</span>
                      <span className="block text-sm text-text-muted">{r.org}</span>
                      {r.detail && <span className="mt-1 block text-sm text-text-muted">{r.detail}</span>}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="border-t border-border px-5 py-3 text-sm text-text-muted">
                More on the activities and workshops on{" "}
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-text-primary underline underline-offset-4">
                  LinkedIn
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* § 4 About */}
      <section id="about" className="scroll-mt-16 px-4 pb-24 pt-4 sm:px-6" aria-labelledby="about-h">
        <div className="mx-auto max-w-6xl">
          <SheetHeading no="§ 4 · About" id="about-h" title="About" />
          <Reveal className="mt-8 grid gap-8 md:grid-cols-[180px_minmax(0,1fr)] md:items-start">
            <Image
              src="/images/sanjyot.jpg"
              alt="Sanjyot Deshpande"
              width={400}
              height={400}
              sizes="180px"
              className="h-44 w-44 border border-text-primary object-cover grayscale-[15%]"
            />
            <div className="max-w-2xl">
              <p className="text-lg leading-relaxed text-text-primary">
                I&apos;m a third-year Electronics &amp; Computer Engineering student specialising in AI/ML at DES Pune
                University. Most of what I build sits where hardware meets software: sensors feeding machine-learning models,
                vehicles driven from phones and game controllers, and robots that find their own way. On the software side
                I&apos;ve built explainable ML tools, database systems and interactive product prototypes.
              </p>
              <p className="mt-4 leading-relaxed text-text-muted">
                I also lead. As founding president of the Robo Club I run its activities and workshops, and I&apos;ve
                coordinated the registration team and the Robo Race at Navonmesh, the university&apos;s flagship technical
                event. I&apos;m currently working on VLSI and digital design projects.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 border border-text-primary bg-text-primary px-4 py-2 text-sm font-medium text-bg-surface transition-opacity hover:opacity-85"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> {contact.email}
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-text-primary px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-text-primary hover:text-bg-surface"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-text-primary px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-text-primary hover:text-bg-surface"
                >
                  <GitHubIcon /> GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
