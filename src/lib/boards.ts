import type { Project } from "@/data/types";
import type { BoardItem } from "@/components/boards/two-boards";
import type { SceneChip } from "@/components/hero/pcb-scene";
import { boardRef, hardwareProjects, softwareProjects } from "@/lib/content";
import { projects } from "@/data/projects";

const THUMBS: Record<string, string> = {
  "athleteguard-ai": "/images/boards/athleteguard.jpg",
  "student-os": "/images/boards/student-os.jpg",
  talentbridge: "/images/boards/talentbridge.jpg",
  tapo: "/images/boards/tapo.jpg",
};

function toItem(p: Project): BoardItem {
  return {
    slug: p.slug,
    ref: boardRef(p),
    title: p.title,
    short: p.short ?? p.title,
    tagline: p.tagline,
    category: p.category,
    status: p.status,
    domains: p.domains,
    pictogram: p.pictogram,
    context: p.context,
    thumb: THUMBS[p.slug],
    stack: p.stack,
    bridge: p.bridge,
  };
}

export function boardItems() {
  return {
    hardware: hardwareProjects().map(toItem),
    software: softwareProjects().map(toItem),
    reserved: projects.some((p) => p.domains.some((d) => d.includes("VLSI")))
      ? undefined
      : { label: "VLSI & digital design", note: "In progress" },
  };
}

/** Chips for the 3D board in the hero (hardware only, at most four). */
export function sceneChips(): SceneChip[] {
  return hardwareProjects()
    .slice(0, 4)
    .map((p) => ({
      slug: p.slug,
      ref: boardRef(p),
      label: (p.short ?? p.title).toUpperCase(),
      sub: p.status === "proposal" ? "PROPOSAL" : p.category === "hybrid" ? "HW + SW" : "HARDWARE",
      proposal: p.status === "proposal",
    }));
}
