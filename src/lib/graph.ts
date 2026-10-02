import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { getProject } from "@/lib/content";

export interface Edge {
  from: string;
  to: string;
  /** Why these two are linked: the fields they share. */
  shared: string[];
}

/**
 * Two projects are linked when they share a field (e.g. both "Embedded Systems"),
 * plus any explicit `connections` written into the data. Each pair appears once.
 */
export function projectEdges(): Edge[] {
  const edges = new Map<string, Edge>();
  const key = (a: string, b: string) => [a, b].sort().join("|");

  for (let i = 0; i < projects.length; i++) {
    for (let j = i + 1; j < projects.length; j++) {
      const a = projects[i];
      const b = projects[j];
      const shared = a.domains.filter((d) => b.domains.includes(d));
      if (shared.length) edges.set(key(a.slug, b.slug), { from: a.slug, to: b.slug, shared });
    }
  }

  for (const p of projects) {
    for (const other of p.connections ?? []) {
      const k = key(p.slug, other);
      if (!edges.has(k) && getProject(other)) edges.set(k, { from: p.slug, to: other, shared: [] });
    }
  }

  return [...edges.values()];
}

export function relatedProjects(slug: string): { project: Project; shared: string[] }[] {
  return projectEdges()
    .filter((e) => e.from === slug || e.to === slug)
    .map((e) => ({ project: getProject(e.from === slug ? e.to : e.from)!, shared: e.shared }))
    .sort((a, b) => b.shared.length - a.shared.length || a.project.priority - b.project.priority);
}

/** Every field used across projects, most common first. */
export function allDomains(): string[] {
  const count = new Map<string, number>();
  for (const p of projects) for (const d of p.domains) count.set(d, (count.get(d) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([d]) => d);
}
