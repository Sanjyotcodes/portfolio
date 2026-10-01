// ============================================
// Engineering OS — Data Model
// ============================================

export type ProjectCategory = "hardware" | "software" | "hybrid";
export type ProjectStatus = "complete" | "in-progress" | "planned";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  priority: number;
  startDate: string;
  endDate?: string;
  thumbnail?: string;
  tags: string[];
  hardware?: HardwareSpec;
  software?: SoftwareSpec;
  links: ProjectLink[];
  sections: ProjectSection[];
  debugLog?: DebugEntry[];
  connections?: string[];
}

export interface HardwareSpec {
  board: string;
  sensors: string[];
  actuators?: string[];
  power?: string;
  communication?: string;
}

export interface SoftwareSpec {
  language: string;
  framework?: string;
  mlModel?: string;
  features?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  icon?: string;
}

export interface ProjectSection {
  id: string;
  title: string;
  content: string;
  media?: MediaItem[];
}

export interface DebugEntry {
  problem: string;
  cause: string;
  fix: string;
  lesson?: string;
}

export interface MediaItem {
  type: "image" | "video" | "diagram" | "code";
  src: string;
  alt: string;
  caption?: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
  category: "education" | "project" | "achievement" | "skill";
  relatedProject?: string;
  icon?: string;
}

export interface Skill {
  name: string;
  category: "hardware" | "software" | "tool" | "language";
  level: "learning" | "comfortable" | "strong";
  icon?: string;
}
