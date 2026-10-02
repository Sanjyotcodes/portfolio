"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProjectCategory } from "@/data/types";
import type { Edge } from "@/lib/graph";
import { ProjectCard, type CardProject } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";

/* ------------------------------------------------------------------
   Project Board: every project is a chip on a circuit board. Copper
   traces join projects that share a field, with signal pulses running
   along them. Hover or focus a chip to light up its traces; pick a
   field to see which projects belong to it.
------------------------------------------------------------------- */

const W = 1000;
const H = 600;
const TOP = 105;
const BOTTOM = 545;

const COLUMN_X: Record<ProjectCategory, number> = { hardware: 205, hybrid: 500, software: 795 };
const COLUMN_ORDER: ProjectCategory[] = ["hardware", "hybrid", "software"];
const COLUMN_LABEL: Record<ProjectCategory, string> = {
  hardware: "HARDWARE",
  hybrid: "HARDWARE + SOFTWARE",
  software: "SOFTWARE",
};
const CATEGORY_TEXT: Record<ProjectCategory, string> = {
  hardware: "Hardware",
  hybrid: "Hardware + Software",
  software: "Software",
};

// Board colours: solder mask, copper, gold pads, silkscreen.
const C = {
  board: "#0f3b2f",
  boardEdge: "#0a2a21",
  grid: "#17503f",
  copper: "#b88f45",
  copperDim: "#6f6136",
  copperLit: "#f2cf78",
  pad: "#d2b26a",
  silk: "#e3ece6",
  chip: "#1b2026",
  chipEdge: "#3a424b",
  pulse: "#fff4cf",
};

type Side = "left" | "right";
type Chip = { p: CardProject; x: number; y: number; w: number; h: number; col: number; ref: string };
type Pin = { x: number; y: number; side: Side };
type Route = { edge: Edge; d: string; a: Pin; b: Pin };

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function layoutChips(projects: CardProject[]): Map<string, Chip> {
  const chips = new Map<string, Chip>();
  const sorted = [...projects].sort((a, b) => a.priority - b.priority);
  COLUMN_ORDER.forEach((cat, col) => {
    const group = sorted.filter((p) => p.category === cat);
    group.forEach((p, i) => {
      const flagship = p.priority === 1;
      const w = flagship ? 236 : 196;
      const h = flagship ? 136 : 96;
      const cy = TOP + ((BOTTOM - TOP) * (i + 0.5)) / group.length;
      chips.set(p.slug, {
        p,
        x: COLUMN_X[cat] - w / 2,
        y: cy - h / 2,
        w,
        h,
        col,
        ref: `U${sorted.indexOf(p) + 1}`,
      });
    });
  });
  return chips;
}

/** Polyline → SVG path with 45° chamfered corners, like a routed PCB trace. */
function chamfer(points: [number, number][], c = 22): string {
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i];
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i + 1];
    const la = Math.hypot(ax - px, ay - py);
    const lb = Math.hypot(bx - px, by - py);
    if (la === 0 || lb === 0) continue;
    const ca = Math.min(c, la / 2);
    const cb = Math.min(c, lb / 2);
    d += ` L ${px + ((ax - px) / la) * ca} ${py + ((ay - py) / la) * ca}`;
    d += ` L ${px + ((bx - px) / lb) * cb} ${py + ((by - py) / lb) * cb}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last[0]} ${last[1]}`;
}

function routeTraces(chips: Map<string, Chip>, edges: Edge[]): Route[] {
  // 1. Decide which side of each chip every edge leaves from.
  type End = { edge: Edge; chip: Chip; other: Chip; side: Side };
  const ends: End[] = [];
  for (const edge of edges) {
    const a = chips.get(edge.from);
    const b = chips.get(edge.to);
    if (!a || !b) continue;
    if (a.col === b.col) {
      const side: Side = a.col === 0 ? "left" : "right"; // same column: go round the outside
      ends.push({ edge, chip: a, other: b, side }, { edge, chip: b, other: a, side });
    } else {
      const [l, r] = a.col < b.col ? [a, b] : [b, a];
      ends.push({ edge, chip: l, other: r, side: "right" }, { edge, chip: r, other: l, side: "left" });
    }
  }

  // 2. Spread pins along each side, ordered by where the trace is heading.
  const pinFor = new Map<End, Pin>();
  const groups = new Map<string, End[]>();
  for (const e of ends) {
    const k = `${e.chip.p.slug}:${e.side}`;
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }
  for (const group of groups.values()) {
    group.sort((m, n) => m.other.y - n.other.y);
    group.forEach((e, i) => {
      const off = (i - (group.length - 1) / 2) * 20;
      const x = e.side === "left" ? e.chip.x : e.chip.x + e.chip.w;
      pinFor.set(e, { x, y: e.chip.y + e.chip.h / 2 + off, side: e.side });
    });
  }

  // 3. Route each edge.
  const routes: Route[] = [];
  let busLane = 0;
  for (let i = 0; i < ends.length; i += 2) {
    const ea = ends[i];
    const eb = ends[i + 1];
    const a = pinFor.get(ea)!;
    const b = pinFor.get(eb)!;
    const out = (p: Pin, dist: number): [number, number] => [p.side === "left" ? p.x - dist : p.x + dist, p.y];
    let pts: [number, number][];

    if (ea.chip.col === eb.chip.col) {
      const outer = a.side === "left" ? Math.min(ea.chip.x, eb.chip.x) - 46 - busLane * 12 : Math.max(ea.chip.x + ea.chip.w, eb.chip.x + eb.chip.w) + 46 + busLane * 12;
      busLane++;
      pts = [[a.x, a.y], [outer, a.y], [outer, b.y], [b.x, b.y]];
    } else if (Math.abs(ea.chip.col - eb.chip.col) === 1) {
      const mid = (a.x + b.x) / 2 + ((i / 2) % 3 - 1) * 12;
      pts = [[a.x, a.y], [mid, a.y], [mid, b.y], [b.x, b.y]];
    } else {
      // Far columns: climb to a bus above or below the board's middle.
      const busY = (a.y + b.y) / 2 < H / 2 ? 72 + busLane * 10 : H - 50 - busLane * 10;
      busLane++;
      pts = [[a.x, a.y], out(a, 28), [out(a, 28)[0], busY], [out(b, 28)[0], busY], out(b, 28), [b.x, b.y]];
    }
    routes.push({ edge: ea.edge, d: chamfer(pts), a, b });
  }
  return routes;
}

function wrap(text: string, max: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max && line) {
      lines.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

export function ProjectExplorer({
  projects,
  edges,
  domains,
  reserved,
}: {
  projects: CardProject[];
  edges: Edge[];
  domains: string[];
  /** An empty, labelled footprint for work that's coming (e.g. VLSI). */
  reserved?: { label: string; note: string };
}) {
  const router = useRouter();
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION_QUERY).matches, () => true);
  const chips = useMemo(() => layoutChips(projects), [projects]);
  const routes = useMemo(() => routeTraces(chips, edges), [chips, edges]);
  const flagship = useMemo(() => [...projects].sort((a, b) => a.priority - b.priority)[0], [projects]);

  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(flagship.slug);
  const [field, setField] = useState<string | null>(null);

  const shown = chips.get(hover ?? selected)!.p;
  const matches = (p: CardProject) => !field || p.domains.includes(field);
  const isLit = (r: Route) =>
    hover ? r.edge.from === hover || r.edge.to === hover : field ? r.edge.shared.includes(field) : false;
  const anyFocus = !!hover || !!field;
  const shownLinks = [
    ...new Set(routes.filter((r) => r.edge.from === shown.slug || r.edge.to === shown.slug).flatMap((r) => r.edge.shared)),
  ];

  return (
    <div>
      {/* Field filter */}
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by field">
        {[null, ...domains].map((d) => {
          const active = field === d;
          return (
            <button
              key={d ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setField(d)}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                active
                  ? "border-text-primary bg-text-primary text-bg-surface"
                  : "border-border bg-bg-surface text-text-muted hover:border-border-hover hover:text-text-primary"
              }`}
            >
              {d ?? "All fields"}
            </button>
          );
        })}
      </div>

      {/* Board (desktop) */}
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-bg-surface md:block">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="group"
          aria-label="Project board: each project is a chip; copper traces connect projects that share a field."
        >
          <defs>
            <pattern id="pcb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1.1" fill={C.grid} />
            </pattern>
            <linearGradient id="chip-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#272d34" />
              <stop offset="1" stopColor={C.chip} />
            </linearGradient>
          </defs>

          {/* Board */}
          <rect x="6" y="6" width={W - 12} height={H - 12} rx="22" fill={C.board} stroke={C.boardEdge} strokeWidth="6" />
          <rect x="6" y="6" width={W - 12} height={H - 12} rx="22" fill="url(#pcb-grid)" />
          {[
            [34, 34],
            [W - 34, 34],
            [34, H - 34],
            [W - 34, H - 34],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="13" fill="#071c16" stroke={C.pad} strokeWidth="4" />
            </g>
          ))}
          <g fill={C.silk} opacity="0.8" style={{ font: "500 12px var(--font-mono), monospace", letterSpacing: "0.12em" }}>
            <text x="62" y="39">SANJYOT DESHPANDE · PROJECT BOARD</text>
            <text x={W - 62} y={H - 28} textAnchor="end">
              REV 2026
            </text>
            {COLUMN_ORDER.map((cat) =>
              projects.some((p) => p.category === cat) ? (
                <text key={cat} x={COLUMN_X[cat]} y="76" textAnchor="middle" opacity="0.75">
                  {COLUMN_LABEL[cat]}
                </text>
              ) : null
            )}
          </g>

          {/* Decorative SMD parts: a few resistors and capacitors near the edges */}
          {[
            [355, 545],
            [395, 545],
            [610, 545],
            [650, 64],
            [350, 64],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x="-11" y="-5" width="22" height="10" rx="1.5" fill="#22282e" />
              <rect x="-11" y="-5" width="5" height="10" fill={C.pad} />
              <rect x="6" y="-5" width="5" height="10" fill={C.pad} />
            </g>
          ))}

          {/* Reserved footprint: an unpopulated chip outline for upcoming work */}
          {reserved && (
            <g role="img" aria-label={`Reserved: ${reserved.label}, ${reserved.note.toLowerCase()}`}>
              {Array.from({ length: 9 }, (_, k) => (
                <g key={k} fill="none" stroke={C.pad} strokeOpacity="0.5" strokeWidth="1.2">
                  <rect x={410 + k * 20} y={430} width="8" height="9" rx="1" />
                  <rect x={410 + k * 20} y={511} width="8" height="9" rx="1" />
                </g>
              ))}
              <rect x="396" y="442" width="208" height="66" rx="6" fill="none" stroke={C.silk} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 5" />
              <text x="500" y="471" textAnchor="middle" fill={C.silk} opacity="0.85" style={{ font: "600 15px var(--font-sans), sans-serif" }}>
                {reserved.label}
              </text>
              <text x="500" y="492" textAnchor="middle" fill={C.silk} opacity="0.6" style={{ font: "500 11px var(--font-mono), monospace" }}>
                {reserved.note}
              </text>
            </g>
          )}

          {/* Traces */}
          {routes.map((r) => {
            const lit = isLit(r);
            return (
              <path
                key={`${r.edge.from}-${r.edge.to}`}
                d={r.d}
                fill="none"
                stroke={lit ? C.copperLit : anyFocus ? C.copperDim : C.copper}
                strokeWidth={lit ? 4.5 : 3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transition: "stroke 200ms, stroke-width 200ms" }}
              />
            );
          })}
          {/* Vias where traces leave the pins */}
          {routes.flatMap((r) => [r.a, r.b]).map((p, i) => (
            <rect
              key={i}
              x={p.side === "left" ? p.x - 12 : p.x}
              y={p.y - 4}
              width="12"
              height="8"
              rx="1"
              fill={C.pad}
            />
          ))}

          {/* Signal pulses */}
          {!reducedMotion &&
            routes.map((r, i) => {
              const lit = isLit(r);
              if (anyFocus && !lit) return null;
              const dur = lit ? 1.6 : 3.2;
              const reverse = i % 2 === 1;
              return (
                <g key={`pulse-${r.edge.from}-${r.edge.to}-${lit}`}>
                  {[0, 0.5].map((phase) => (
                    <g key={phase}>
                      <circle r="7" fill={C.pulse} opacity="0.18">
                        <animateMotion
                          dur={`${dur}s`}
                          begin={`${-(phase * dur + i * 0.4)}s`}
                          repeatCount="indefinite"
                          path={r.d}
                          keyPoints={reverse ? "1;0" : "0;1"}
                          keyTimes="0;1"
                          calcMode="linear"
                        />
                      </circle>
                      <circle r="3" fill={C.pulse}>
                        <animateMotion
                          dur={`${dur}s`}
                          begin={`${-(phase * dur + i * 0.4)}s`}
                          repeatCount="indefinite"
                          path={r.d}
                          keyPoints={reverse ? "1;0" : "0;1"}
                          keyTimes="0;1"
                          calcMode="linear"
                        />
                      </circle>
                    </g>
                  ))}
                </g>
              );
            })}

          {/* Chips */}
          {[...chips.values()].map((c) => {
            const active = c.p.slug === (hover ?? selected);
            const dim = !matches(c.p);
            const pinCount = Math.floor((c.w - 30) / 18);
            const lines = wrap(c.p.short ?? c.p.title, c.p.priority === 1 ? 18 : 16);
            return (
              <a
                key={c.p.slug}
                href={`/projects/${c.p.slug}`}
                aria-label={`${c.p.title}: ${c.p.tagline}`}
                onMouseEnter={() => setHover(c.p.slug)}
                onMouseLeave={() => {
                  setHover(null);
                  setSelected(c.p.slug);
                }}
                onFocus={() => setHover(c.p.slug)}
                onBlur={() => {
                  setHover(null);
                  setSelected(c.p.slug);
                }}
                onClick={(e) => {
                  e.preventDefault();
                  router.push(`/projects/${c.p.slug}`);
                }}
                className="cursor-pointer outline-none [&:focus-visible_.chip-body]:stroke-[#93b6f5] [&:focus-visible_.chip-body]:stroke-[3]"
                style={{ opacity: dim ? 0.28 : 1, transition: "opacity 200ms" }}
              >
                {/* top + bottom pins */}
                {Array.from({ length: pinCount }, (_, k) => {
                  const px = c.x + 15 + k * 18 + (c.w - 30 - (pinCount - 1) * 18 - 8) / 2;
                  return (
                    <g key={k} fill={C.pad}>
                      <rect x={px} y={c.y - 9} width="8" height="10" rx="1" />
                      <rect x={px} y={c.y + c.h - 1} width="8" height="10" rx="1" />
                    </g>
                  );
                })}
                <rect x={c.x + 5} y={c.y + 7} width={c.w} height={c.h} rx="6" fill="#06190f" opacity="0.55" />
                <rect
                  className="chip-body"
                  x={c.x}
                  y={c.y}
                  width={c.w}
                  height={c.h}
                  rx="6"
                  fill="url(#chip-body)"
                  stroke={active ? C.copperLit : C.chipEdge}
                  strokeWidth={active ? 2.5 : 1.5}
                  style={{ transition: "stroke 200ms" }}
                />
                <circle cx={c.x + 15} cy={c.y + 15} r="4.5" fill="#0f1317" stroke="#444c55" />
                <text x={c.x + c.w - 12} y={c.y + 20} textAnchor="end" fill="#7f8a95" style={{ font: "500 11px var(--font-mono), monospace" }}>
                  {c.ref}
                </text>
                {lines.map((line, k) => (
                  <text
                    key={k}
                    x={c.x + c.w / 2}
                    y={c.y + c.h / 2 + (k - (lines.length - 1) / 2) * 20 - 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#f3f5f7"
                    style={{ font: `600 ${c.p.priority === 1 ? 19 : 16}px var(--font-sans), sans-serif` }}
                  >
                    {line}
                  </text>
                ))}
                <text
                  x={c.x + c.w / 2}
                  y={c.y + c.h - 15}
                  textAnchor="middle"
                  fill="#9eb0a8"
                  style={{ font: "500 11px var(--font-mono), monospace" }}
                >
                  {CATEGORY_TEXT[c.p.category]}
                </text>
              </a>
            );
          })}
        </svg>

        {/* Detail panel */}
        <div className="flex flex-col gap-4 border-t border-border p-5 sm:flex-row sm:items-center sm:justify-between" aria-live="polite">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-text-primary">{shown.title}</h2>
              <Badge variant={shown.category}>{CATEGORY_TEXT[shown.category]}</Badge>
            </div>
            <p className="mt-1 text-sm text-text-muted">{shown.tagline}</p>
            {shownLinks.length > 0 && (
              <p className="mt-2 text-xs text-text-muted">
                Connected through <span className="font-medium text-text-primary">{shownLinks.join(", ")}</span>
              </p>
            )}
          </div>
          <Link
            href={`/projects/${shown.slug}`}
            className="inline-flex shrink-0 items-center rounded-lg bg-accent-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Open project
          </Link>
        </div>
      </div>

      {/* Mobile: the same projects as cards, filtered by field */}
      <div className="grid gap-4 md:hidden">
        <h2 className="sr-only">Featured projects</h2>
        {projects
          .filter(matches)
          .sort((a, b) => a.priority - b.priority)
          .map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
      </div>
    </div>
  );
}
