import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { confirmed } from "@/lib/content";

/**
 * All dashboard numbers are derived from the data files.
 * Never hardcode a count — add it here instead. Placeholders never count.
 */
export function deriveStats() {
  const byCategory = {
    hardware: projects.filter((p) => p.category === "hardware").length,
    hybrid: projects.filter((p) => p.category === "hybrid").length,
    software: projects.filter((p) => p.category === "software").length,
  };

  const boards = [...new Set(confirmed(projects.map((p) => p.hardware?.board ?? "")))].sort();

  const components = [
    ...new Set(
      projects.flatMap((p) => confirmed([...(p.hardware?.sensors ?? []), ...(p.hardware?.actuators ?? [])]))
    ),
  ].sort();

  const languages = [...new Set(confirmed(projects.map((p) => p.software?.language ?? "")))].sort();

  const mlModels = [...new Set(confirmed(projects.map((p) => p.software?.mlModel ?? "")))].sort();

  // Tag frequency, most-used first
  const tagCounts = new Map<string, number>();
  for (const p of projects) for (const t of confirmed(p.tags)) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const tags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const debugEntries = projects.reduce((sum, p) => sum + (p.debugLog?.length ?? 0), 0);

  return {
    totalProjects: projects.length,
    hardwareProjects: byCategory.hardware,
    softwareProjects: byCategory.software,
    hybridProjects: byCategory.hybrid,
    byCategory,
    boards,
    components,
    languages,
    mlModels,
    tags,
    debugEntries,
    totalSkills: skills.length,
  };
}
