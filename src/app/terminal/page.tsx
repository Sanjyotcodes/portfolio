import type { Metadata } from "next";
import Link from "next/link";
import { skills } from "@/data/skills";
import { PageHeader } from "@/components/page-header";
import { TerminalSession, type TermStep } from "@/components/terminal-session";
import { contact, hardwareProjects, softwareProjects, sortedProjects } from "@/lib/content";
import { achievements, leadershipRoles } from "@/data/profile";

export const metadata: Metadata = {
  title: "Terminal | Sanjyot Deshpande",
  description: "Sanjyot's resume, printed from a terminal.",
};

function buildSession(): TermStep[] {
  const projects = sortedProjects();
  const flagship = projects[0];
  const group = (cat: string) =>
    skills
      .filter((s) => s.category === cat)
      .map((s) => s.name)
      .join(", ");

  return [
    { cmd: "whoami", output: [{ text: `${contact.name} — ${contact.role}` }] },
    { cmd: "cat tagline.txt", output: [{ text: contact.tagline, tone: "accent" }] },
    {
      cmd: "cat skills.txt",
      output: [
        { text: `hardware   ${group("hardware")}` },
        { text: `languages  ${group("language")}` },
        { text: `software   ${group("software")}` },
        { text: `tools      ${group("tool")}` },
      ],
    },
    {
      cmd: "ls hardware/",
      output: [{ text: hardwareProjects().map((p) => `${p.slug}/`).join("  "), items: hardwareProjects().map((p) => `${p.slug}/`), tone: "accent" }],
    },
    {
      cmd: "ls software/",
      output: [{ text: softwareProjects().map((p) => `${p.slug}/`).join("  "), items: softwareProjects().map((p) => `${p.slug}/`), tone: "teal" }],
    },
    {
      cmd: `cat hardware/${flagship.slug}/README`,
      output: [{ text: flagship.title }, { text: flagship.tagline, tone: "muted" }],
    },
    {
      cmd: "cat achievements.log",
      output: achievements.map((a) => ({ text: `${a.when.padEnd(22)} ${a.title}` })),
    },
    {
      cmd: "cat leadership.log",
      output: leadershipRoles.map((r) => ({ text: `${r.when.padEnd(16)} ${r.role}` })),
    },
    {
      cmd: "cat contact.txt",
      output: [
        { text: contact.email, href: `mailto:${contact.email}` },
        { text: contact.linkedin, href: contact.linkedin },
        { text: contact.github, href: contact.github },
      ],
    },
    { cmd: "exit", output: [{ text: "Session saved. Thanks for reading.", tone: "muted" }] },
  ];
}

export default function TerminalPage() {
  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader no="§ 5 · Terminal" title="Resume, in a terminal" intro="Same resume, different interface. Every line below is printed from the site's project and skill data." />
      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <TerminalSession steps={buildSession()} />
          <p className="mt-6 text-center text-sm text-text-muted">
            Prefer plain text?{" "}
            <Link href="/recruiter" className="text-accent-link hover:underline">
              Open Recruiter Mode
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
