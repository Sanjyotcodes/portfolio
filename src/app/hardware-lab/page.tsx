import type { Metadata } from "next";
import { LabView } from "@/components/lab-view";
import { projectsForLab } from "@/lib/content";
import { deriveStats } from "@/lib/derive-stats";
import { smallBuilds } from "@/data/small-builds";

export const metadata: Metadata = {
  title: "Hardware Lab | Sanjyot Deshpande",
  description: "Boards, sensors and robots Sanjyot has wired, soldered and debugged.",
};

export default function HardwareLabPage() {
  const { boards, components } = deriveStats();
  return (
    <LabView
      path="hardware-lab"
      title="Hardware Lab"
      intro="Everything with a circuit: boards, sensors, motors and the robots built from them."
      projects={projectsForLab("hardware")}
      inventoryTitle="Parts bin"
      inventory={[...boards, ...components]}
      lab="hardware"
      smallBuilds={smallBuilds.filter((b) => b.kind === "hardware")}
      accent="text-accent-primary"
    />
  );
}
