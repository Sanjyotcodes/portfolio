# MASTER PROMPT — Sanjyot Deshpande // Engineering OS Portfolio

> Last updated: 2026-12-21 (Phase 2 redesign: Datasheet theme, two boards, new projects, achievements)

---

## WHO

**Sanjyot Deshpande** — third-year Electronics & Computer Engineering student (AI/ML specialization), DES Pune University, Pune, India.

- Comfortable with hardware (Arduino, ESP32, sensors, soldering) and Python
- Beginner with web tooling (Git, Vercel, terminal)
- Wants brief, very simple step-by-step guidance — no extra guide documents

### Contact (confirmed, real URLs only)

- Email: sanjyot.deshpande2006@gmail.com
- LinkedIn: https://www.linkedin.com/in/sanjyot-deshpande-86a69730a/
- GitHub: https://github.com/Sanjyotcodes

### Tagline

**"Hardware by instinct. Software by intent."**

### Photo

- Casual photo saved at `docs/sanjyot-photo.jpg` (event photo, suit)
- Formal photo to be provided later — swap when available

---

## GOAL

Build an interactive engineering portfolio / digital CV styled as an **"engineering operating system"**. It should make recruiters think *"this person actually builds things"*. It must stay professional, fast, accessible, and honest.

---

## STACK

| Layer | Tech |
|-------|------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Code highlighting | Shiki |
| Content | MDX |
| Hosting | Vercel (free tier) |
| Domain | sanjyot.vercel.app |

No Three.js unless clearly justified.

---

## DESIGN — "Drafting paper" (2026-10-02, replaces Soldering Iron)

Sanjyot asked for simple, aesthetic, easy to read and formal; orange/white read as generic.

| Token | Hex | Purpose |
|-------|-----|---------|
| `bg-deep` | `#eff2f5` | Page — cool drafting vellum (deliberately not cream) |
| `bg-surface` | `#ffffff` | Cards, panels |
| `bg-elevated` | `#e4e9ee` | Chips, hover |
| `text-primary` | `#15202c` | Navy ink |
| `text-muted` | `#546173` | Secondary text |
| `accent-primary` | `#0e5c46` | PCB solder-mask green — hardware, primary actions |
| `accent-secondary` | `#2453a6` | Schematic blue — software |
| `accent-code` | `#3b4757` | Graphite — hybrid, small technical marks |
| `border` | `#d3dae2` | Lines |

Type: IBM Plex Sans + IBM Plex Mono (self-hosted in src/fonts). Dark islands (terminal, code) use `.dark-scope`.
Bold element: the Project Board (/projects) — a real-looking PCB with chips, copper traces, signal pulses.
Motion: pixel intro on home (skills → name, once per session), cursor-reactive dot field in hero, rotating "I build…" line, card spotlight on hover. All respect reduced motion.
No "sanjyot.os" logo, no "Engineering OS" badge, no ~/path eyebrows, no all-caps labels outside the PCB silkscreen.

## PROJECTS (7 total, priority order)

### 1. Plastic Detection / Sensor Fusion ★ FLAGSHIP

- **Hardware:** Arduino Mega, 4x TCRT5000 (IR reflective), HC-SR04 (ultrasonic), TCS34725 (color sensor)
- **ML:** Random Forest classifier
- **Treatment:** Full interactive teardown with 8 tabs: Problem → Architecture → Hardware → Data → ML → Build → Code → Debug
- **Status:** Details needed in Batch 2 (wiring, accuracy, photos, repo link, debug stories)

### 2. Remote Controlled Car

- **Hardware:** ESP32/ESP8266, L298N motor driver, 4 BO motors
- **Treatment:** Build + Debug log showing real problems and fixes
- **Status:** Details needed in Batch 2 (exact components, problems hit, photos, repo link)

### 3. Football Player Injury Early Warning System

- **Stack:** Python/ML
- **Treatment:** Interactive demo with clearly labelled "Demo / sample inputs" — NOT medical advice
- **Status:** Details needed in Batch 2 (model, features, dataset, accuracy, repo link)

### 4. Student OS AI

- **Stack:** [PLACEHOLDER — NEED USER INPUT on tech stack]
- **Description:** Student assistant app — notes storage, attendance marking & tracking, Google API integration for AI insights on attendance/notes patterns, plus student utility features
- **Treatment:** Standard project page
- **Status:** Details needed in Batch 2

### 5. Attendance Manager

- **Stack:** [PLACEHOLDER — NEED USER INPUT]
- **Description:** [PLACEHOLDER — NEED USER INPUT — is this separate from Student OS AI or a sub-feature?]
- **Treatment:** Standard project page
- **Status:** Details needed in Batch 2

### 6. Line Follower

- **Category:** Hardware/Robotics
- **Treatment:** Standard project page
- **Status:** Details needed in Batch 2

### 7. Hardware Playground

- **Description:** Collection of small sensor experiments
- **Treatment:** Collection page (multiple mini-entries)
- **Status:** Details needed in Batch 2

---

## KEY FEATURES

### Recruiter Mode (`/recruiter`)

Clean, fast, single-page view for hiring managers. No fluff — skills, projects, contact. Accessible via URL or toggle in nav.

### Project Galaxy

2D SVG graph/constellation showing how projects connect (shared components, skills, evolution). Falls back to cards on mobile.

### Hardware Lab

Page grouping all hardware projects with component lists and photos.

### Software Lab

Page grouping all software/ML projects.

### Build Log

Chronological timeline of what was built and when — honest entries, not curated highlights.

### Timeline

Sanjyot's journey — college, first project, hackathons, team work.

### Terminal Resume Exit

Easter egg: terminal-style session that "outputs" resume data as if from a CLI.

### Dashboard

Derived counts — total projects, sensors used, boards used, etc. **All numbers computed from the data files, never hardcoded.**

---

## HARD RULES

1. **Never invent metrics, dates, awards, links, results, or counts.** Use `[PLACEHOLDER — NEED USER INPUT]` for anything not confirmed.
2. **Links appear only when real URLs are provided.**
3. **Do not overstate expertise.** Sanjyot is a student, not a senior engineer.
4. **Avoid generic AI-portfolio design:** no gradients, blobs, neon, glassmorphism, stock art, particles.
5. **Every animation needs a purpose.** Respect `prefers-reduced-motion`.
6. **Performance, mobile, and accessibility are mandatory.** Target Lighthouse 90+ across all categories.
7. **Dashboard numbers are derived from project data**, never hardcoded.

---

## SITEMAP

```
/                             → Landing page (hero + at-a-glance stats)
/projects                     → Project Galaxy (SVG graph / mobile cards)
/projects/plastic-detection   → Flagship teardown (8 tabs)
/projects/rc-car              → Build + Debug log
/projects/football-injury     → Demo with sample data
/projects/student-os          → Standard project page
/projects/line-follower       → Standard project page
/hardware-lab                 → Hardware projects grouped
/software-lab                 → Software/ML projects grouped
/build-log                    → Chronological build entries
/timeline                     → Personal journey
/recruiter                    → Recruiter Mode (clean, fast, one-page)
/terminal                     → Terminal-style resume easter egg
```

---

## BUILD SEQUENCE (21 Phases)

| # | Phase | What happens | Needs |
|---|-------|-------------|-------|
| 0 | Discovery | ✅ COMPLETE — brief confirmed, Batch 1 locked | — |
| 1 | Setup | ✅ Next.js scaffold, Git init, ESLint, Tailwind, deploy blank to Vercel | Node.js on machine |
| 2 | Design plan | ✅ Spacing/type scale, color tokens, component inventory | — |
| 3 | Design system | ✅ Tailwind config, base components (Button, Card, Section, Badge) | Phase 2 |
| 4 | Data model | ✅ TypeScript types for projects, timeline, skills; data files | Phase 3 |
| 5 | Shell + Recruiter | ✅ Site layout (nav, footer), Recruiter Mode toggle, `/recruiter` | Phase 4, Batch 1 |
| 6 | Landing | ✅ Hero section, at-a-glance stats, project previews | Phase 5 |
| 7 | Dashboard | ❌ Removed 2026-10-02 — no project counts (selected-work framing) | — |
| 8 | Case-study template | ✅ Reusable project page component | Phase 4 |
| 9 | Galaxy | ✅ 2D SVG project graph + mobile card fallback | Phase 8 |
| 10 | Hardware Lab | ✅ Hardware projects grouped page | Phase 8 |
| 11 | Software Lab | ✅ Software/ML projects grouped page | Phase 8 |
| 12 | Build Log | Chronological build entries page | Phase 4 |
| 13 | Plastic teardown | ✅ Content, photos, pin table, dataset, code excerpts in (still open: accuracy, how synthetic rows were made, dates, v1/v2 photo order) — Flagship interactive 8-tab page | Phase 8, Batch 2 |
| 14 | Football demo | ✅ "Try it" tab (4-of-6 rule) + real dashboard screenshots — Interactive demo + sample data disclaimer | Phase 8, Batch 2 |
| 15 | Timeline | Personal journey page | Batch 3 |
| 16 | Terminal exit | ✅ Terminal-style resume easter egg | Phase 5 |
| 17 | Real content | Replace all placeholders with actual data | Batches 2–3 |
| 18 | Audit | 🟡 Lighthouse 93–100 on all four scores (home, flagship, recruiter) — final check after real content. A11y, performance, Lighthouse, link checks | Phase 17 |
| 19 | SEO | ✅ Meta tags, Open Graph, sitemap.xml, robots.txt | Phase 18 |
| 20 | Deploy | Final Vercel deployment | Phase 19, Batch 4 |

---

## DECISIONS LOG

- Galaxy links are derived from shared confirmed tags/parts (src/lib/graph.ts), not hand-written guesses. `connections[]` stays available for links Sanjyot confirms.
- Unconfirmed values render as a "coming soon" pill (src/components/ui/pending.tsx); raw [PLACEHOLDER text never reaches the page.
- Fonts are self-hosted (src/fonts) so builds never depend on Google Fonts.
- Build Log (Phase 12) and Timeline (Phase 15) wait for real dates — every project date is still a placeholder.

- Plastic Detection facts come from Sanjyot's notes + his public repo (Seacure.ino, Dashboard.pde, SEACURE_Plastic_1000.csv). His repo circuit diagram is not used on the site (board graphic has garbled pin labels); the pin table is built from the firmware instead.
- Bench photo cropped to remove background monitor/laptop screens before publishing.

- RC Car: stills taken from Sanjyot's PS5 video; one 11.5 s silent clip (MP4 + WebM, ~0.6 MB, loads only on play) shows the 5 cm ultrasonic stop. Phone-controller video not received yet.

- 2026-10-02 · "Selected work, not all work" (Sanjyot's call): no project counts anywhere. Dashboard page removed; landing stats replaced by focus chips; lab inventories show no totals; derive-stats no longer computes project counts.
- 5 full projects: Plastic Detection, Student OS AI, Football, RC Car, Line Follower. Hardware Playground items + Attendance Manager moved to one-line "Smaller builds" (data/small-builds.ts) on the Lab pages and Recruiter Mode.
- Football facts come from running his repo (Streamlit app). The fit label is rule-based (≥4 of 6 checks), so model accuracy (GB 99.2%) is described as learning the rule, with the 87.3% always-fit baseline. His description mentioned distance/shots/goals/tackles; the code doesn't use them — site follows the code. Real player name/nationality blurred in the screenshot. "Try it" tab runs the 4-of-6 rule client-side, labelled demo / not medical advice.
- Student OS AI and Attendance Manager repos are private (404 publicly), so no repo links on the site.
- Line Follower: no photos or code exist; page uses a drawn top-view diagram and a sketch clearly labelled illustrative. No stock/generic photos used.
- About section on landing: small photo + bio + "Founding President, Robo Club (2025–present)". Photo kept out of Recruiter Mode / print.

- 2026-10-02 · Redesign: new palette/type above; logo removed (Home link added to nav); Project Galaxy → Project Board (PCB); cards show professional fields (`domains`) instead of parts/tags; projects linked by shared fields; copy frames projects as highlights of a wider body of work; smaller builds renamed formally with a field label.

- 2026-10-02 · "Remote Controlled Car" renamed **Reverse Collision Lockout System** (slug reverse-collision-lockout; /projects/rc-car 308-redirects). Framed as a scaled vehicle-safety prototype for locking out reverse gear. Priority 2; Student OS moved to 4.
- 2026-10-02 · Full-stack removed from focus (Sanjyot: not his strength): intro has 4 stages (embedded, robotics, IoT, ML); "I build" line, copy and metadata updated; web-stack items removed from skills (Student OS page still lists its real stack). Focus areas: embedded systems, robotics, IoT, machine learning, hardware.
- VLSI placeholder: reserved dashed footprint on the Project Board + "In progress" note on Hardware Lab + About line + "VLSI design (learning)" skill. Both placeholders disappear automatically once any project has a domain containing "VLSI" — add VLSI projects with category "hardware" and domains like ["VLSI & Digital Design", ...].

- 2026-10-02 · Attendance Manager → "Attendance Console" (the live app's own name), live at https://sanjyot-attendence.netlify.app (Netlify). Linked from home "Also built", Projects "More builds", Software Lab and Recruiter Mode. Kept as a smaller build; could become a full project page if screenshots are provided (the workspace can't reach netlify.app to capture them).

- 2026-10-08 · Hero: dot-grid background removed (looked generic). Replaced by an oscilloscope (src/components/hero-scope.tsx) showing simulated signals from hardware in his projects: motor PWM (490 Hz), HC-SR04 echo (58 µs/cm, as in Seacure.ino), a 115200 8N1 UART frame spelling SANJYOT, and an IR sensor on A0. Channel buttons, pointer probe, auto-cycles until used, static under reduced motion, pauses off-screen.
- 2026-10-08 · Project Board page: board framed like an EDA tool — one-line field toolbar, inspector strip under the board (selected chip, fields, connected chips, Open), docked to the bottom of the screen on phones. "Featured projects" cards replaced by a Project index whose refs (U1…) match the chips.
- 2026-10-08 · Architecture diagrams moved to Mermaid: sources in /diagrams/*.mmd (optional <name>.tall.mmd for phones), rendered to inline SVG by scripts/render-diagrams.mjs and committed in src/diagrams, so visitors never download Mermaid. Diagrams only restate facts already on the site. `flow` steps removed from the data model; sections use `diagram: { name, alt, caption }`. Expand button opens the diagram full screen. Mermaid quirk: a subgraph with no internal links is drawn across its stated direction.

## PHASE 2 (2026-12-21)

- Theme "Datasheet" replaces "Drafting paper": paper #f4f1ea / sheet #fbf9f4, ink #111111 / #57534c, board green #1f5a44 (hardware), print blue #2d4fd6 (software), signal orange #b8361d (refs, section numbers). Inter Tight (local variable font) + IBM Plex Mono. Square corners, ruled lines, numbered sections (§ 1…). All text pairs pass WCAG AA.
- Home is "Two boards. One bridge." (src/components/boards/two-boards.tsx): hardware chips on the PCB (unchanged colours), software modules on a dark systems board. Projects are independent blocks with their own little circuits; nothing is wired to anything else except SEACURE → J1 → USB cable → predict.py (its real serial link). Rough.js draws the hand-written note on the cable. GSAP (ScrollTrigger, DrawSVG, MotionPath) draws the boards in; Motion handles reveals; Lenis smooth-scrolls (off under reduced motion).
- Hero: 3D PCB (React Three Fiber + drei, src/components/hero/pcb-scene.tsx) on desktop with motion allowed; the oscilloscope everywhere else. three.js loads lazily, after idle.
- Football Fitness replaced by AthleteGuard AI (v1 real SoccerMon + 2.0 synthetic, one project); /projects/football-injury 308-redirects to /projects/athleteguard-ai. New: TalentBridge (DBMS), Tapo (fintech, Finance Minor), MineGuards (SIH 2026 proposal, hardware). Screenshots taken by running each repo locally; Tapo film clip recorded from its site.
- Achievements page + home section: CIIAR On-Job Training (26 May–26 Jun 2026, SEACURE) and SIH 2026 internal-round consolation prize (4th, 7 Sep 2026). Certificates shown with PRN hidden. Leadership: Robo Club founding president; Navonmesh coordinator (registration 2025, Robo Race 2026).
- Proposals (status "proposal") stay out of lab inventories.

## INFORMATION STILL NEEDED

### Batch 2 — For project pages (Phases 8–14)

For each project: what it does, what problem it solves, tech stack, components used, code repo link, photos, what went wrong during the build, any numbers (accuracy, data size).

Special attention:
- **Plastic Detection:** wiring diagram, training data details, RF accuracy, build photos, debug stories
- **RC Car:** exact boards, motor specs, WiFi/control problems, photos
- **Football Injury:** ML model, features, dataset (real or synthetic), accuracy
- **Student OS AI:** full tech stack, features list, screenshots, repo link
- **Attendance Manager:** clarify if separate from Student OS AI
- **Line Follower:** description, photo, repo link
- **Hardware Playground:** list of experiments

### Batch 3 — For timeline and about (Phases 15–16)

- Timeline events: college start, first project date, hackathons, team work
- About-me text: interests beyond engineering
- Resume PDF (if download link desired)

### Batch 4 — For deploy (Phase 20)

- GitHub repo created and linked
- Vercel account connected
- Google Analytics ID (optional)
- Any real external links

---

## WORKING STYLE

- Work in phases. After each step: what changed, what to open in browser, what's needed next.
- Run lint, type-check, and build after each working step.
- Commit to Git after each working step.
- Ask for information in small batches only.
- Explain terms a beginner might not know.
