"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/types";
import type { Edge } from "@/lib/graph";
import { Badge } from "@/components/ui/badge";

const W = 960;
const H = 460;
const TOP = 40; // room for column headings

const columns: { category: ProjectCategory; x: number; label: string }[] = [
  { category: "hardware", x: 170, label: "HARDWARE" },
  { category: "hybrid", x: 480, label: "HARDWARE + SOFTWARE" },
  { category: "software", x: 790, label: "SOFTWARE" },
];

const tone: Record<ProjectCategory, string> = {
  hardware: "var(--color-accent-primary)",
  hybrid: "var(--color-accent-code)",
  software: "var(--color-accent-secondary)",
};

type Node = { project: Project; x: number; y: number; r: number };

function layout(projects: Project[]): Map<string, Node> {
  const nodes = new Map<string, Node>();
  for (const col of columns) {
    const group = projects
      .filter((p) => p.category === col.category)
      .sort((a, b) => a.priority - b.priority);
    group.forEach((project, i) => {
      const y = TOP + ((H - TOP) * (i + 1)) / (group.length + 1);
      nodes.set(project.slug, { project, x: col.x, y, r: project.priority === 1 ? 30 : 18 });
    });
  }
  return nodes;
}

/** Orthogonal "PCB trace" between two nodes; same-column pairs bulge sideways. */
function tracePath(a: Node, b: Node): string {
  if (a.x === b.x) {
    const bulge = a.x + 70;
    return `M ${a.x} ${a.y} C ${bulge} ${a.y}, ${bulge} ${b.y}, ${b.x} ${b.y}`;
  }
  const [l, r] = a.x < b.x ? [a, b] : [b, a];
  const mid = (l.x + r.x) / 2;
  return `M ${l.x} ${l.y} H ${mid} V ${r.y} H ${r.x}`;
}

/** Split a title into short lines for SVG text (no native wrapping in SVG). */
function wrap(text: string, max = 20): string[] {
  const words = text.split(" — ")[0].split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max && line) {
      lines.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}

export function ProjectGalaxy({ projects, edges }: { projects: Project[]; edges: Edge[] }) {
  const router = useRouter();
  const nodes = layout(projects);
  const flagship = [...projects].sort((a, b) => a.priority - b.priority)[0];
  const [activeSlug, setActiveSlug] = useState<string>(flagship.slug);
  const active = nodes.get(activeSlug)!.project;
  const activeEdges = edges.filter((e) => e.from === activeSlug || e.to === activeSlug);

  return (
    <div className="rounded-xl border border-border bg-bg-surface">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="group"
        aria-label="Project Galaxy: projects grouped by hardware, hybrid and software, linked by shared parts and skills"
      >
        <defs>
          <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--color-border)" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#dots)" rx="12" />

        {columns.map((c) => (
          <text
            key={c.category}
            x={c.x}
            y={36}
            textAnchor="middle"
            className="font-mono"
            fontSize="12"
            letterSpacing="2"
            fill={tone[c.category]}
          >
            {c.label}
          </text>
        ))}

        {/* Traces */}
        {edges.map((e) => {
          const a = nodes.get(e.from);
          const b = nodes.get(e.to);
          if (!a || !b) return null;
          const lit = e.from === activeSlug || e.to === activeSlug;
          return (
            <path
              key={`${e.from}-${e.to}`}
              d={tracePath(a, b)}
              fill="none"
              stroke={lit ? "var(--color-accent-primary)" : "var(--color-border-hover)"}
              strokeWidth={lit ? 2 : 1.25}
              strokeLinejoin="round"
              className="transition-[stroke] duration-200"
            />
          );
        })}

        {/* Nodes */}
        {[...nodes.values()].map(({ project, x, y, r }) => {
          const isActive = project.slug === activeSlug;
          const color = tone[project.category];
          const lines = wrap(project.title);
          return (
            <a
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`${project.title}. ${project.tagline}`}
              onMouseEnter={() => setActiveSlug(project.slug)}
              onFocus={() => setActiveSlug(project.slug)}
              onClick={(e) => {
                e.preventDefault();
                router.push(`/projects/${project.slug}`);
              }}
              className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-text-primary"
            >
              {/* Focus/active ring */}
              <circle
                cx={x}
                cy={y}
                r={r + 7}
                fill="none"
                stroke={isActive ? color : "transparent"}
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />
              <circle cx={x} cy={y} r={r} fill="var(--color-bg-deep)" stroke={color} strokeWidth="2" />
              <circle cx={x} cy={y} r={r * 0.35} fill={color} />
              {lines.map((line, i) => (
                <text
                  key={i}
                  x={x}
                  y={y + r + 22 + i * 16}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight={isActive ? 600 : 400}
                  fill={isActive ? "var(--color-text-primary)" : "var(--color-text-muted)"}
                >
                  {line}
                </text>
              ))}
            </a>
          );
        })}
      </svg>

      {/* Detail panel — updates as you hover/tab through nodes */}
      <div
        className="flex flex-col gap-4 border-t border-border p-5 sm:flex-row sm:items-center sm:justify-between"
        aria-live="polite"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold text-text-primary">{active.title}</h2>
            <Badge variant={active.category}>{active.category}</Badge>
          </div>
          <p className="mt-1 text-sm text-text-muted">{active.tagline}</p>
          {activeEdges.length > 0 && (
            <p className="mt-2 font-mono text-xs text-text-muted">
              linked by:{" "}
              <span className="text-accent-code">
                {[...new Set(activeEdges.flatMap((e) => e.shared))].join(", ")}
              </span>
            </p>
          )}
        </div>
        <Link
          href={`/projects/${active.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent-primary px-4 py-2 text-sm font-semibold text-bg-deep transition-opacity hover:opacity-90"
        >
          Open project <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
