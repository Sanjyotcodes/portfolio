import type { Metadata } from "next";
import { LabView } from "@/components/lab-view";
import { projectsForLab } from "@/lib/content";
import { deriveStats } from "@/lib/derive-stats";
import { smallBuilds } from "@/data/small-builds";

export const metadata: Metadata = {
  title: "Software Lab | Sanjyot Deshpande",
  description: "Machine learning models and apps Sanjyot has built.",
};

export default function SoftwareLabPage() {
  const { languages, mlModels } = deriveStats();
  return (
    <LabView
      title="Software Lab"
      intro="Machine learning and applied AI, including the software side of the hardware projects."
      projects={projectsForLab("software")}
      inventoryTitle="Languages and models"
      inventory={[...languages, ...mlModels]}
      smallBuilds={smallBuilds.filter((b) => b.kind === "software")}
      accent="text-accent-secondary"
    />
  );
}
