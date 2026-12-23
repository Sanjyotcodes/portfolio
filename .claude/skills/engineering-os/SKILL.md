---
name: engineering-os
description: Rules, data model, feature specs, and quality gates for Sanjyot's Engineering OS portfolio website.
---

# Engineering OS — Skill Reference

## Data Model

All project/timeline/skill data lives in TypeScript files under `src/data/`.
Dashboard counts are **derived** at build time — never hardcoded.

### Project

```typescript
type ProjectCategory = "hardware" | "software" | "hybrid";
type ProjectStatus = "complete" | "in-progress" | "planned";

interface Project {
  slug: string;                    // URL-safe ID: "plastic-detection"
  title: string;                   // Display name
  tagline: string;                 // One-line description
  category: ProjectCategory;
  status: ProjectStatus;
  priority: number;                // 1 = flagship, higher = lower priority
  startDate: string;               // ISO date or "YYYY-MM"
  endDate?: string;
  thumbnail?: string;              // Path to image
  tags: string[];                  // ["arduino", "random-forest", "sensors"]
  hardware?: HardwareSpec;
  software?: SoftwareSpec;
  links: ProjectLink[];
  sections: ProjectSection[];      // Ordered content blocks
  debugLog?: DebugEntry[];         // Build problems and fixes
  connections?: string[];          // Slugs of related projects (for Galaxy)
}

interface HardwareSpec {
  board: string;                   // "Arduino Mega 2560"
  sensors: string[];
  actuators?: string[];
  power?: string;
  communication?: string;          // "WiFi", "Bluetooth", "Serial"
}

interface SoftwareSpec {
  language: string;
  framework?: string;
  mlModel?: string;
  features?: string[];
}

interface ProjectLink {
  label: string;                   // "GitHub", "Live Demo", "Paper"
  url: string;                     // Must be a real, verified URL
  icon?: string;                   // Lucide icon name
}

interface ProjectSection {
  id: string;                      // "problem", "architecture", "hardware", etc.
  title: string;
  content: string;                 // MDX content or plain text
  media?: MediaItem[];
}

interface DebugEntry {
  problem: string;
  cause: string;
  fix: string;
  lesson?: string;
}

interface MediaItem {
  type: "image" | "video" | "diagram" | "code";
  src: string;
  alt: string;
  caption?: string;
}
```

### Timeline Entry

```typescript
interface TimelineEntry {
  date: string;                    // ISO date or "YYYY-MM"
  title: string;
  description: string;
  category: "education" | "project" | "achievement" | "skill";
  relatedProject?: string;         // Project slug
  icon?: string;                   // Lucide icon name
}
```

### Skill

```typescript
interface Skill {
  name: string;
  category: "hardware" | "software" | "tool" | "language";
  level: "learning" | "comfortable" | "strong";  // Honest self-assessment
  icon?: string;
}
```

---

## Feature Specs

### Recruiter Mode (`/recruiter`)

- Accessible via direct URL `/recruiter` AND a toggle in the navbar
- One-page layout: name, tagline, skills grid, project cards (title + one-line + tags), education, contact
- No animations, no fancy interactions — just clean information
- Page loads in under 1 second
- Print-friendly (CSS `@media print`)

### Two boards (`/` and `/projects`)

- Hardware projects (category hardware / hybrid) are chips on the PCB, refs U1…; software projects are modules on the systems board, refs S1…
- Every project is its own block with its own local circuit. Do NOT wire projects to each other. The only cable is SEACURE's real USB-serial link to predict.py (`bridge` in the data)
- Wide layout (1300×700) on laptops, tall layout (600×2100) on phones; inspector docks to the bottom on phones; first tap selects, second opens
- Software modules show a real screenshot thumbnail (public/images/boards); hardware chips show a silkscreen pictogram (`pictogram` in the data)

### Diagrams

- Mermaid sources live in `/diagrams/*.mmd`; add `<name>.tall.mmd` when the phone version needs a different layout
- Render with `node scripts/render-diagrams.mjs` (needs mermaid + playwright); commit the SVGs in `src/diagrams`
- Reference from a section with `diagram: { name, alt, caption }`; alt text must describe the whole diagram
- Diagrams restate facts already on the page; never add components or numbers that aren't confirmed

### No project counts (decided 2026-10-02)

The site presents selected work. Do not show how many projects exist anywhere
(no totals, no "N projects", no per-category counts). The old `/dashboard` page
was removed for this reason. Inventories (boards, parts, stack) may be listed,
without totals.

### Plastic Detection Teardown (`/projects/plastic-detection`)

Interactive tabbed page with 8 sections:
1. **Problem** — what's being solved and why
2. **Architecture** — system block diagram
3. **Hardware** — component list, wiring, pin mapping
4. **Data** — how training data was collected, sample size
5. **ML** — model choice, features, accuracy
6. **Build** — build photos, assembly steps
7. **Code** — key code snippets with Shiki highlighting
8. **Debug** — what broke and how it was fixed

### Terminal Exit (`/terminal`)

- Styled like a terminal emulator (monospace font, dark bg, blinking cursor)
- "Runs" commands that output resume data:
  ```
  $ whoami
  Sanjyot Deshpande — ECE Student, DES Pune University

  $ cat skills.txt
  Hardware: Arduino, ESP32, Sensors, Soldering
  Software: Python, ML, [...]

  $ ls projects/
  plastic-detection/  rc-car/  football-injury/  [...]
  ```
- Not a real terminal — pre-scripted sequence with typing animation
- `prefers-reduced-motion`: show all text instantly, no typing effect

---

## Quality Gates

Every commit must pass:

1. **`npm run lint`** — zero ESLint errors
2. **`npx tsc --noEmit`** — zero TypeScript errors
3. **`npm run build`** — successful Next.js build
4. **No placeholder in production** — `[PLACEHOLDER` grep returns zero hits before final deploy
5. **Lighthouse scores** (target, checked at Phase 18):
   - Performance ≥ 90
   - Accessibility ≥ 90
   - Best Practices ≥ 90
   - SEO ≥ 90

### Accessibility Checklist

- [ ] All images have descriptive `alt` text
- [ ] Color contrast ratio ≥ 4.5:1 for body text, ≥ 3:1 for large text
- [ ] All interactive elements keyboard-accessible
- [ ] Skip-to-content link on every page
- [ ] `prefers-reduced-motion` disables/simplifies all animations
- [ ] Semantic HTML (`<nav>`, `<main>`, `<article>`, `<section>`)
- [ ] ARIA labels where needed (icon-only buttons, etc.)
- [ ] Focus indicators visible

### Performance Checklist

- [ ] Images optimized (Next.js `<Image>` component, WebP)
- [ ] Fonts loaded with `next/font` (no FOUT)
- [ ] No layout shift (CLS < 0.1)
- [ ] Code-split per route (automatic with App Router)
- [ ] SVGs inline where small, lazy-loaded where large

---

## Anti-Patterns (DO NOT)

- ❌ Invent any metric, date, award, link, or result
- ❌ Use stock photography or generic illustrations
- ❌ Add blue-purple gradients, glassmorphism, neon glow, particle effects
- ❌ Overstate skills ("expert in" → use "comfortable with" or "learning")
- ❌ Show project counts or totals
- ❌ Show raw part names/kebab tags on cards — use the project's `domains` (fields)
- ❌ Re-add the sanjyot.os logo or Engineering OS badge
- ❌ Add links without confirmed real URLs
- ❌ Skip `alt` text on images
- ❌ Use animation without purpose
- ❌ Ignore mobile layout
- ❌ Load three.js outside the desktop hero (it is lazy-loaded there only)
- ❌ Link projects to each other on the boards
