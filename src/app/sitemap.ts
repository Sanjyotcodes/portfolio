import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const base = "https://sanjyotdeshpande.vercel.app";

const pages = [
  { path: "", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/recruiter", priority: 0.8 },
  { path: "/achievements", priority: 0.8 },
  { path: "/hardware-lab", priority: 0.6 },
  { path: "/software-lab", priority: 0.6 },
  { path: "/terminal", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: base + p.path, lastModified: now, priority: p.priority })),
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: now,
      priority: p.priority === 1 ? 0.9 : 0.7,
    })),
  ];
}
