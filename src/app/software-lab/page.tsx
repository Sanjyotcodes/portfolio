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
      path="software-lab"
      title="Software Lab"
      intro="Machine learning models and apps, including the software side of the hardware projects."
      projects={projectsForLab("software")}
      inventoryTitle="Stack"
      inventory={[...languages, ...mlModels]}
      lab="software"
      smallBuilds={smallBuilds.filter((b) => b.kind === "software")}
      accent="text-accent-secondary"
    />
  );
}
