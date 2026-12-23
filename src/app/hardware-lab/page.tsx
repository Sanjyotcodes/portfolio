import type { Metadata } from "next";
import { LabView } from "@/components/lab-view";
import { hardwareProjects } from "@/lib/content";
import { deriveStats } from "@/lib/derive-stats";
import { smallBuilds } from "@/data/small-builds";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Hardware Lab | Sanjyot Deshpande",
  description: "Boards, sensors and robots Sanjyot has wired, soldered and debugged.",
};

export default function HardwareLabPage() {
  const { boards, components } = deriveStats();
  return (
    <LabView
      no="§ 2.1 · Hardware"
      title="Hardware Lab"
      intro="Embedded systems, robotics and IoT: the projects where circuits, sensors and motors do the work."
      projects={hardwareProjects()}
      inventoryTitle="Platforms and components"
      inventory={[...boards, ...components]}
      smallBuilds={smallBuilds.filter((b) => b.kind === "hardware")}
      inProgress={
        projects.some((p) => p.domains.some((d) => d.includes("VLSI")))
          ? undefined
          : { title: "VLSI and digital design", detail: "Projects underway. Write-ups will be added here as they're completed." }
      }
      accent="text-accent-primary"
    />
  );
}
