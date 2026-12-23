import { projects as allProjects } from "@/data/projects";
import { skills } from "@/data/skills";
import { confirmed } from "@/lib/content";

/**
 * Inventories (boards, parts, languages…) derived from the project data.
 * The site deliberately shows no project counts: it presents selected work.
 */
export function deriveStats() {
  // Proposals list planned parts, not parts that were built, so they stay out.
  const projects = allProjects.filter((p) => p.status !== "proposal");
  const boards = [...new Set(confirmed(projects.map((p) => p.hardware?.board ?? "")))].sort();

  const components = [
    ...new Set(
      projects.flatMap((p) => confirmed([...(p.hardware?.sensors ?? []), ...(p.hardware?.actuators ?? [])]))
    ),
  ].sort();

  const languages = [
    ...new Set(confirmed(projects.flatMap((p) => [p.software?.language ?? ""].flat()))),
  ].sort();

  const mlModels = [...new Set(confirmed(projects.map((p) => p.software?.mlModel ?? "")))].sort();

  // Tag frequency, most-used first
  const tagCounts = new Map<string, number>();
  for (const p of projects) for (const t of confirmed(p.tags)) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const tags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const debugEntries = projects.reduce((sum, p) => sum + (p.debugLog?.length ?? 0), 0);

  return {
    boards,
    components,
    languages,
    mlModels,
    tags,
    debugEntries,
    totalSkills: skills.length,
  };
}
