import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

/**
 * All dashboard numbers are derived from the data files.
 * Never hardcode a count — add it here instead.
 */
export function deriveStats() {
  const totalProjects = projects.length;

  // Exact category counts — these always sum to totalProjects.
  const hardwareProjects = projects.filter((p) => p.category === "hardware").length;
  const softwareProjects = projects.filter((p) => p.category === "software").length;
  const hybridProjects = projects.filter((p) => p.category === "hybrid").length;

  const uniqueSensors = new Set(
    projects.flatMap((p) => p.hardware?.sensors ?? [])
  );

  const uniqueBoards = new Set(
    projects
      .map((p) => p.hardware?.board)
      .filter((b): b is string => !!b && !b.startsWith("[PLACEHOLDER"))
  );

  const uniqueLanguages = new Set(
    projects
      .map((p) => p.software?.language)
      .filter((l): l is string => !!l && !l.startsWith("[PLACEHOLDER"))
  );

  const totalDebugEntries = projects.reduce(
    (sum, p) => sum + (p.debugLog?.length ?? 0),
    0
  );

  const totalTags = new Set(
    projects.flatMap((p) => p.tags.filter((t) => !t.startsWith("[PLACEHOLDER")))
  );

  return {
    totalProjects,
    hardwareProjects,
    softwareProjects,
    hybridProjects,
    uniqueSensors: uniqueSensors.size,
    uniqueBoards: uniqueBoards.size,
    uniqueLanguages: uniqueLanguages.size,
    totalDebugEntries,
    totalTags: totalTags.size,
    totalSkills: skills.length,
  };
}
