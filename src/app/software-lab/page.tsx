import type { Metadata } from "next";
import { LabView } from "@/components/lab-view";
import { softwareProjects } from "@/lib/content";
import { deriveStats } from "@/lib/derive-stats";
import { smallBuilds } from "@/data/small-builds";

export const metadata: Metadata = {
  title: "Software Lab | Sanjyot Deshpande",
  description: "Machine-learning tools, database systems and web apps Sanjyot has built.",
};

export default function SoftwareLabPage() {
  const { languages, mlModels } = deriveStats();
  return (
    <LabView
      no="§ 2.2 · Software"
      title="Software Lab"
      intro="Explainable machine learning, database systems and interactive product prototypes: the modules on the systems board."
      projects={softwareProjects()}
      inventoryTitle="Languages and models"
      inventory={[...languages, ...mlModels]}
      smallBuilds={smallBuilds.filter((b) => b.kind === "software")}
      accent="text-accent-secondary"
    />
  );
}
