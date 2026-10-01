import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { confirmed, getProject } from "@/lib/content";

export interface Edge {
  from: string;
  to: string;
  /** Why these two are linked — the shared tags/parts, never a guess. */
  shared: string[];
}

/** Everything confirmed about a project that another project could share. */
function traits(p: Project): Set<string> {
  return new Set(
    confirmed([
      ...p.tags,
      ...(p.hardware ? [p.hardware.board, ...p.hardware.sensors, ...(p.hardware.actuators ?? [])] : []),
    ]).map((t) => t.toLowerCase())
  );
}

/**
 * Edges come from overlapping confirmed traits, plus any explicit `connections`
 * written into the data. Each pair appears once.
 */
export function projectEdges(): Edge[] {
  const edges = new Map<string, Edge>();
  const key = (a: string, b: string) => [a, b].sort().join("|");

  for (let i = 0; i < projects.length; i++) {
    for (let j = i + 1; j < projects.length; j++) {
      const a = projects[i];
      const b = projects[j];
      const tb = traits(b);
      const shared = [...traits(a)].filter((t) => tb.has(t));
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
