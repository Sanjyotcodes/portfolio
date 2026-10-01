import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/types";

/** True when a value is still waiting on real input from Sanjyot. */
export function isPending(value?: string | null): boolean {
  return !value || value.trim().startsWith("[PLACEHOLDER");
}

/** Drop placeholder entries from a list. */
export function confirmed(values: string[] = []): string[] {
  return values.filter((v) => !isPending(v));
}

export function sortedProjects(): Project[] {
  return [...projects].sort((a, b) => a.priority - b.priority);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Hybrid projects belong to both labs. */
export function projectsForLab(lab: "hardware" | "software"): Project[] {
  return sortedProjects().filter((p) => p.category === lab || p.category === "hybrid");
}

export const categoryLabel: Record<ProjectCategory, string> = {
  hardware: "Hardware",
  software: "Software",
  hybrid: "Hardware + Software",
};

export const statusLabel: Record<Project["status"], string> = {
  complete: "Complete",
  "in-progress": "In progress",
  planned: "Planned",
};

export const contact = {
  name: "Sanjyot Deshpande",
  tagline: "Hardware by instinct. Software by intent.",
  role: "Third-year ECE (AI/ML) · DES Pune University",
  email: "sanjyot.deshpande2006@gmail.com",
  linkedin: "https://www.linkedin.com/in/sanjyot-deshpande-86a69730a/",
  github: "https://github.com/Sanjyotcodes",
};
