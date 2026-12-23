// ============================================
// Engineering OS — Data Model
// ============================================

export type ProjectCategory = "hardware" | "software" | "hybrid";
export type ProjectStatus = "complete" | "in-progress" | "planned" | "proposal";

/** Line-art pictogram drawn on the project's chip / module on the home boards. */
export type Pictogram = "sensor-array" | "vehicle" | "line-robot" | "mine-node" | "readiness" | "database" | "tap-card" | "planner";

export interface Project {
  slug: string;
  short?: string;
  /** Professional fields the project belongs to, shown on cards. Used to link projects. */
  domains: string[];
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
  /** Pictogram drawn on the project's block on the boards. */
  pictogram?: Pictogram;
  /** Hardware project with a software half: drawn with a cable to the software board. */
  bridge?: { label: string; detail: string };
  /** One-line stack shown on the software board, e.g. "Flask · MySQL · Chart.js". */
  stack?: string;
  /** Where the work was done or what it was for, shown in the header. */
  context?: string;
}

export interface HardwareSpec {
  board: string;
  sensors: string[];
  actuators?: string[];
  power?: string;
  communication?: string;
}

export interface SoftwareSpec {
  /** One language or several (e.g. Python + Arduino C++). */
  language: string | string[];
  framework?: string;
  database?: string;
  /** External AI service, e.g. "Google Gemini API". */
  ai?: string;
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
  /** Paragraphs separated by a blank line. */
  content: string;
  media?: MediaItem[];
  /** A Mermaid diagram from /diagrams, pre-rendered to src/diagrams/<name>.{wide,tall}.svg. */
  diagram?: DiagramRef;
  table?: DataTable;
  snippets?: CodeSnippet[];
}

export interface DiagramRef {
  /** File name in /diagrams without ".mmd". */
  name: string;
  /** Full text description of what the diagram shows. */
  alt: string;
  caption?: string;
}

export interface DataTable {
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface CodeSnippet {
  /** File name as it appears in the repo, e.g. "Seacure.ino". */
  file: string;
  lang: "cpp" | "python" | "java" | "typescript" | "javascript";
  code: string;
  note?: string;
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
  /** Intrinsic pixel size — required for images and videos so the layout never jumps. */
  width?: number;
  height?: number;
  /** Still frame shown before a video plays. */
  poster?: string;
  /** Optional smaller WebM copy of a video; browsers pick whichever they support. */
  srcWebm?: string;
}

/** Small experiments listed in one line each, not full project pages. */
export interface SmallBuild {
  title: string;
  detail: string;
  domain: string;
  /** Live link, when the build is publicly usable. */
  url?: string;
  kind: "hardware" | "software";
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
