"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProjectCategory } from "@/data/types";
import type { Edge } from "@/lib/graph";
import type { CardProject } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";

/* ------------------------------------------------------------------
   Project Board: every project is a chip on a circuit board. Copper
   traces join projects that share a field, with signal pulses running
   along them. Hover or focus a chip to light up its traces; pick a
   field to see which projects belong to it.
------------------------------------------------------------------- */

/* Two layouts of the same board. Routing always works in a "frame" where
   categories run along the x axis; the portrait board is that frame transposed,
   so on phones the categories stack top-to-bottom and traces run vertically. */
type Geo = {
  id: string;
  W: number; // real width
  H: number; // real height
  transpose: boolean;
  main: Record<ProjectCategory, number>; // frame x of each category
  cross: [number, number]; // frame y range chips spread across
  chip: { w: number; h: number; fw: number; fh: number }; // frame sizes (normal, flagship)
  font: { title: number; flagship: number; small: number; silk: number; wrap: number; wrapFlag: number };
  pulse: number;
  reserved: { x: number; y: number; w: number; h: number };
  smd: [number, number][];
};

const LANDSCAPE: Geo = {
  id: "wide",
  W: 1000,
  H: 600,
  transpose: false,
  main: { hardware: 205, hybrid: 500, software: 795 },
  cross: [105, 545],
  chip: { w: 196, h: 96, fw: 236, fh: 136 },
  font: { title: 16, flagship: 19, small: 11, silk: 12, wrap: 16, wrapFlag: 18 },
  pulse: 1,
  reserved: { x: 396, y: 442, w: 208, h: 66 },
  smd: [[355, 545], [395, 545], [610, 545], [650, 64], [350, 64]],
};

const PORTRAIT: Geo = {
  id: "tall",
  W: 600,
  H: 1160,
  transpose: true,
  main: { hardware: 235, hybrid: 565, software: 895 },
  cross: [40, 560],
  // frame w = real height, frame h = real width
  chip: { w: 110, h: 230, fw: 140, fh: 270 },
  font: { title: 22, flagship: 26, small: 14, silk: 14, wrap: 16, wrapFlag: 18 },
  pulse: 1.4,
  reserved: { x: 190, y: 1054, w: 220, h: 64 },
  smd: [[470, 40], [510, 40], [100, 1112], [140, 1112]],
};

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

type Side = "left" | "right" | "top" | "bottom";
type Chip = { p: CardProject; x: number; y: number; w: number; h: number; col: number; ref: string };
type Pin = { x: number; y: number; side: Side };
type Route = { edge: Edge; d: string; a: Pin; b: Pin };
type Pt = [number, number];

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function layoutChips(projects: CardProject[], g: Geo): Map<string, Chip> {
  const chips = new Map<string, Chip>();
  const sorted = [...projects].sort((a, b) => a.priority - b.priority);
  const [c0, c1] = g.cross;
  COLUMN_ORDER.forEach((cat, col) => {
    const group = sorted.filter((p) => p.category === cat);
    group.forEach((p, i) => {
      const flagship = p.priority === 1;
      const w = flagship ? g.chip.fw : g.chip.w;
      const h = flagship ? g.chip.fh : g.chip.h;
      const cy = c0 + ((c1 - c0) * (i + 0.5)) / group.length;
      chips.set(p.slug, { p, x: g.main[cat] - w / 2, y: cy - h / 2, w, h, col, ref: `U${sorted.indexOf(p) + 1}` });
    });
  });
  return chips;
}

/** Frame → real coordinates. */
const tPt = (g: Geo, [x, y]: Pt): Pt => (g.transpose ? [y, x] : [x, y]);
const tChip = (g: Geo, c: Chip): Chip => (g.transpose ? { ...c, x: c.y, y: c.x, w: c.h, h: c.w } : c);
const tSide = (g: Geo, s: Side): Side => (!g.transpose ? s : s === "left" ? "top" : s === "right" ? "bottom" : s);

/** Polyline → SVG path with 45° chamfered corners, like a routed PCB trace. */
function chamfer(points: Pt[], c = 22): string {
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

function routeTraces(chips: Map<string, Chip>, edges: Edge[], g: Geo): Route[] {
  const frameH = g.transpose ? g.W : g.H;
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
    const out = (p: Pin, dist: number): Pt => [p.side === "left" ? p.x - dist : p.x + dist, p.y];
    let pts: Pt[];

    if (ea.chip.col === eb.chip.col) {
      const outer = a.side === "left" ? Math.min(ea.chip.x, eb.chip.x) - 46 - busLane * 12 : Math.max(ea.chip.x + ea.chip.w, eb.chip.x + eb.chip.w) + 46 + busLane * 12;
      busLane++;
      pts = [[a.x, a.y], [outer, a.y], [outer, b.y], [b.x, b.y]];
    } else if (Math.abs(ea.chip.col - eb.chip.col) === 1) {
      const mid = (a.x + b.x) / 2 + ((i / 2) % 3 - 1) * 12;
      pts = [[a.x, a.y], [mid, a.y], [mid, b.y], [b.x, b.y]];
    } else {
      // Far columns: climb to a bus above or below the board's middle.
      const busY = (a.y + b.y) / 2 < frameH / 2 ? 72 + busLane * 10 : frameH - 50 - busLane * 10;
      busLane++;
      pts = [[a.x, a.y], out(a, 28), [out(a, 28)[0], busY], [out(b, 28)[0], busY], out(b, 28), [b.x, b.y]];
    }
    const real = (p: Pin): Pin => {
      const [x, y] = tPt(g, [p.x, p.y]);
      return { x, y, side: tSide(g, p.side) };
    };
    routes.push({ edge: ea.edge, d: chamfer(pts.map((q) => tPt(g, q))), a: real(a), b: real(b) });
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

type BoardProps = {
  g: Geo;
  projects: CardProject[];
  edges: Edge[];
  reserved?: { label: string; note: string };
  reducedMotion: boolean;
  focus: string | null;
  active: string;
  field: string | null;
  className: string;
  onEnter: (slug: string) => void;
  onLeave: (slug: string) => void;
  onActivate: (slug: string) => void;
};

/** One drawing of the board, in either orientation. */
function Board({ g, projects, edges, reserved, reducedMotion, focus, active, field, className, onEnter, onLeave, onActivate }: BoardProps) {
  const frameChips = useMemo(() => layoutChips(projects, g), [projects, g]);
  const routes = useMemo(() => routeTraces(frameChips, edges, g), [frameChips, edges, g]);
  const chips = useMemo(() => [...frameChips.values()].map((c) => tChip(g, c)), [frameChips, g]);
  const { W, H } = g;
  const id = (name: string) => `${name}-${g.id}`;

  const matches = (p: CardProject) => !field || p.domains.includes(field);
  const isLit = (r: Route) =>
    focus ? r.edge.from === focus || r.edge.to === focus : field ? r.edge.shared.includes(field) : false;
  const anyFocus = !!focus || !!field;
  const silk = `500 ${g.font.silk}px var(--font-mono), monospace`;
  const rs = reserved ? g.reserved : null;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="group"
      aria-label="Project board: each project is a chip; copper traces connect projects that share a field."
    >
      <defs>
        <pattern id={id("pcb-grid")} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.1" fill={C.grid} />
        </pattern>
        <linearGradient id={id("chip-body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#272d34" />
          <stop offset="1" stopColor={C.chip} />
        </linearGradient>
      </defs>

      {/* Board */}
      <rect x="6" y="6" width={W - 12} height={H - 12} rx="22" fill={C.board} stroke={C.boardEdge} strokeWidth="6" />
      <rect x="6" y="6" width={W - 12} height={H - 12} rx="22" fill={`url(#${id("pcb-grid")})`} />
      {[
        [34, 34],
        [W - 34, 34],
        [34, H - 34],
        [W - 34, H - 34],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="13" fill="#071c16" stroke={C.pad} strokeWidth="4" />
      ))}
      <g fill={C.silk} opacity="0.8" style={{ font: silk, letterSpacing: "0.12em" }}>
        <text x="62" y="39">
          SANJYOT DESHPANDE · PROJECT BOARD
        </text>
        <text x={W - 62} y={H - 28} textAnchor="end">
          REV 2026
        </text>
        {COLUMN_ORDER.map((cat) => {
          if (!projects.some((p) => p.category === cat)) return null;
          return g.transpose ? (
            <text key={cat} x="0" y="0" textAnchor="middle" opacity="0.75" transform={`translate(28 ${g.main[cat]}) rotate(-90)`}>
              {COLUMN_LABEL[cat]}
            </text>
          ) : (
            <text key={cat} x={g.main[cat]} y="76" textAnchor="middle" opacity="0.75">
              {COLUMN_LABEL[cat]}
            </text>
          );
        })}
      </g>

      {/* Decorative SMD parts: a few resistors and capacitors near the edges */}
      {g.smd.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-11" y="-5" width="22" height="10" rx="1.5" fill="#22282e" />
          <rect x="-11" y="-5" width="5" height="10" fill={C.pad} />
          <rect x="6" y="-5" width="5" height="10" fill={C.pad} />
        </g>
      ))}

      {/* Reserved footprint: an unpopulated chip outline for upcoming work */}
      {reserved && rs && (
        <g role="img" aria-label={`Reserved: ${reserved.label}, ${reserved.note.toLowerCase()}`}>
          {Array.from({ length: Math.floor((rs.w - 20) / 20) }, (_, k) => (
            <g key={k} fill="none" stroke={C.pad} strokeOpacity="0.5" strokeWidth="1.2">
              <rect x={rs.x + 14 + k * 20} y={rs.y - 12} width="8" height="9" rx="1" />
              <rect x={rs.x + 14 + k * 20} y={rs.y + rs.h + 3} width="8" height="9" rx="1" />
            </g>
          ))}
          <rect x={rs.x} y={rs.y} width={rs.w} height={rs.h} rx="6" fill="none" stroke={C.silk} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 5" />
          <text x={rs.x + rs.w / 2} y={rs.y + 29} textAnchor="middle" fill={C.silk} opacity="0.85" style={{ font: `600 ${g.font.silk + 3}px var(--font-sans), sans-serif` }}>
            {reserved.label}
          </text>
          <text x={rs.x + rs.w / 2} y={rs.y + 50} textAnchor="middle" fill={C.silk} opacity="0.6" style={{ font: `500 ${g.font.small}px var(--font-mono), monospace` }}>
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
      {/* Pads where traces leave the pins */}
      {routes.flatMap((r) => [r.a, r.b]).map((p, i) => {
        const vertical = p.side === "top" || p.side === "bottom";
        return (
          <rect
            key={i}
            x={vertical ? p.x - 4 : p.side === "left" ? p.x - 12 : p.x}
            y={vertical ? (p.side === "top" ? p.y - 12 : p.y) : p.y - 4}
            width={vertical ? 8 : 12}
            height={vertical ? 12 : 8}
            rx="1"
            fill={C.pad}
          />
        );
      })}

      {/* Signal pulses */}
      {!reducedMotion &&
        routes.map((r, i) => {
          const lit = isLit(r);
          if (anyFocus && !lit) return null;
          const dur = (lit ? 1.6 : 3.2) * g.pulse;
          const reverse = i % 2 === 1;
          return (
            <g key={`pulse-${r.edge.from}-${r.edge.to}-${lit}`}>
              {[0, 0.5].map((phase) =>
                [
                  { r: 7, o: 0.18 },
                  { r: 3, o: 1 },
                ].map((dot) => (
                  <circle key={`${phase}-${dot.r}`} r={dot.r} fill={C.pulse} opacity={dot.o}>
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
                ))
              )}
            </g>
          );
        })}

      {/* Chips */}
      {chips.map((c) => {
        const on = c.p.slug === active;
        const dim = !matches(c.p);
        const flag = c.p.priority === 1;
        const titleSize = flag ? g.font.flagship : g.font.title;
        const lines = wrap(c.p.short ?? c.p.title, flag ? g.font.wrapFlag : g.font.wrap);
        // Decorative pins sit on the sides the traces don't use.
        const along = g.transpose ? c.h : c.w;
        const pinCount = Math.floor((along - 30) / 18);
        const pinStart = (along - 30 - (pinCount - 1) * 18 - 8) / 2 + 15;
        return (
          <a
            key={c.p.slug}
            href={`/projects/${c.p.slug}`}
            aria-label={`${c.p.title}: ${c.p.tagline}`}
            onMouseEnter={() => onEnter(c.p.slug)}
            onMouseLeave={() => onLeave(c.p.slug)}
            onFocus={() => onEnter(c.p.slug)}
            onBlur={() => onLeave(c.p.slug)}
            onClick={(e) => {
              e.preventDefault();
              onActivate(c.p.slug);
            }}
            className="cursor-pointer outline-none [&:focus-visible_.chip-body]:stroke-[#93b6f5] [&:focus-visible_.chip-body]:stroke-[3]"
            style={{ opacity: dim ? 0.28 : 1, transition: "opacity 200ms" }}
          >
            {Array.from({ length: pinCount }, (_, k) => {
              const o = pinStart + k * 18;
              return g.transpose ? (
                <g key={k} fill={C.pad}>
                  <rect x={c.x - 9} y={c.y + o} width="10" height="8" rx="1" />
                  <rect x={c.x + c.w - 1} y={c.y + o} width="10" height="8" rx="1" />
                </g>
              ) : (
                <g key={k} fill={C.pad}>
                  <rect x={c.x + o} y={c.y - 9} width="8" height="10" rx="1" />
                  <rect x={c.x + o} y={c.y + c.h - 1} width="8" height="10" rx="1" />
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
              fill={`url(#${id("chip-body")})`}
              stroke={on ? C.copperLit : C.chipEdge}
              strokeWidth={on ? 2.5 : 1.5}
              style={{ transition: "stroke 200ms" }}
            />
            <circle cx={c.x + 15} cy={c.y + 15} r="4.5" fill="#0f1317" stroke="#444c55" />
            <text x={c.x + c.w - 12} y={c.y + 8 + g.font.small} textAnchor="end" fill="#7f8a95" style={{ font: `500 ${g.font.small}px var(--font-mono), monospace` }}>
              {c.ref}
            </text>
            {lines.map((line, k) => (
              <text
                key={k}
                x={c.x + c.w / 2}
                y={c.y + c.h / 2 + (k - (lines.length - 1) / 2) * titleSize * 1.2 - 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f3f5f7"
                style={{ font: `600 ${titleSize}px var(--font-sans), sans-serif` }}
              >
                {line}
              </text>
            ))}
            <text
              x={c.x + c.w / 2}
              y={c.y + c.h - 14}
              textAnchor="middle"
              fill="#9eb0a8"
              style={{ font: `500 ${g.font.small}px var(--font-mono), monospace` }}
            >
              {CATEGORY_TEXT[c.p.category]}
            </text>
          </a>
        );
      })}
    </svg>
  );
}

const TOUCH_QUERY = "(hover: none)";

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
  const flagship = useMemo(() => [...projects].sort((a, b) => a.priority - b.priority)[0], [projects]);

  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(flagship.slug);
  const [field, setField] = useState<string | null>(null);
  // Touch screens have no hover, so a tapped chip keeps its traces lit.
  const [tapped, setTapped] = useState<string | null>(null);

  const shownSlug = hover ?? selected;
  const shown = projects.find((p) => p.slug === shownSlug) ?? flagship;
  const refOf = useMemo(() => {
    const m = new Map<string, string>();
    [...projects].sort((a, b) => a.priority - b.priority).forEach((p, i) => m.set(p.slug, `U${i + 1}`));
    return m;
  }, [projects]);
  const neighbours = edges
    .filter((e) => e.from === shown.slug || e.to === shown.slug)
    .map((e) => ({ p: projects.find((q) => q.slug === (e.from === shown.slug ? e.to : e.from))!, shared: e.shared }))
    .filter((n) => n.p)
    .sort((a, b) => a.p.priority - b.p.priority);

  const choose = (slug: string) => {
    setHover(null);
    setSelected(slug);
    setTapped(slug);
  };
  const pickField = (d: string | null) => {
    setField(d);
    setHover(null);
    setTapped(null);
  };

  const boardProps = {
    projects,
    edges,
    reserved,
    reducedMotion,
    focus: hover ?? tapped,
    active: shownSlug,
    field,
    onEnter: (slug: string) => setHover(slug),
    onLeave: (slug: string) => {
      setHover(null);
      setSelected(slug);
    },
    // On touch screens the first tap selects a chip (lighting its traces);
    // a second tap, or "Open project", opens it.
    onActivate: (slug: string) => {
      if (window.matchMedia(TOUCH_QUERY).matches && selected !== slug) {
        setSelected(slug);
        setTapped(slug);
        return;
      }
      router.push(`/projects/${slug}`);
    },
  };

  return (
    <div className="rounded-2xl border border-border bg-bg-surface shadow-[0_1px_2px_rgba(21,32,44,0.04)]">
      {/* Toolbar: field filter in one scrollable line */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Field</span>
        <div className="relative min-w-0 flex-1">
          <div
            className="no-scrollbar flex gap-1.5 overflow-x-auto pr-8"
            role="group"
            aria-label="Filter projects by field"
          >
            {[null, ...domains].map((d) => {
              const on = field === d;
              return (
                <button
                  key={d ?? "all"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickField(d)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[13px] transition-colors ${
                    on
                      ? "bg-text-primary text-bg-surface"
                      : "text-text-muted hover:bg-bg-elevated hover:text-text-primary"
                  }`}
                >
                  {d ?? "All"}
                </button>
              );
            })}
          </div>
          <span
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg-surface to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>

      <div>
        {/* Wide board for laptops, tall board for phones */}
        <div className="bg-bg-deep p-2 sm:p-3">
          <Board g={LANDSCAPE} className="hidden h-auto w-full md:block" {...boardProps} />
          <Board g={PORTRAIT} className="block h-auto w-full md:hidden" {...boardProps} />
        </div>

        {/* Inspector. On phones it docks to the bottom of the screen while the board is in view. */}
        <aside
          className="sticky bottom-0 z-10 flex flex-col gap-4 rounded-b-2xl border-t border-border bg-bg-surface px-4 py-3 shadow-[0_-8px_24px_-16px_rgba(21,32,44,0.35)] sm:p-5 lg:static lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8 lg:p-6 lg:shadow-none"
          aria-label="Selected project"
        >
          <div aria-live="polite" className="min-w-0">
            <div className="flex items-center justify-between gap-3 lg:block">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                  Selected · {refOf.get(shown.slug)}
                </p>
                <h2 className="mt-1 truncate text-base font-semibold leading-snug text-text-primary lg:mt-1.5 lg:whitespace-normal lg:text-lg">
                  {shown.title}
                </h2>
              </div>
              <Link
                href={`/projects/${shown.slug}`}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-accent-primary px-3.5 py-2 text-sm font-semibold text-white lg:hidden"
              >
                Open
              </Link>
            </div>
            <p className="mt-1.5 text-[11px] text-text-muted lg:hidden">Tap a chip to select it, tap again to open.</p>
            <div className="mt-2 hidden lg:block">
              <Badge variant={shown.category}>{CATEGORY_TEXT[shown.category]}</Badge>
            </div>
            <p className="mt-3 hidden text-sm text-text-muted lg:block">{shown.tagline}</p>
            <div className="mt-4 hidden items-center gap-3 lg:flex">
              <Link
                href={`/projects/${shown.slug}`}
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-accent-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Open project
              </Link>
              <p className="text-xs text-text-muted">Hover a chip to trace it; click to open.</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Fields</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {shown.domains.map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    onClick={() => pickField(field === d ? null : d)}
                    aria-pressed={field === d}
                    className={`rounded-md border px-2 py-0.5 text-xs transition-colors ${
                      field === d
                        ? "border-accent-primary bg-accent-primary/10 text-accent-primary"
                        : "border-border text-text-primary hover:border-border-hover"
                    }`}
                  >
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {neighbours.length > 0 && (
            <div className="hidden lg:block">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Connected to</h3>
              <ul className="mt-1 divide-y divide-border">
                {neighbours.map(({ p, shared }) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => choose(p.slug)}
                      className="group flex w-full items-baseline gap-3 py-1.5 text-left"
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-accent-code">{refOf.get(p.slug)}</span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-text-primary group-hover:text-accent-primary">
                          {p.short ?? p.title}
                        </span>
                        <span className="block text-xs text-text-muted">{shared.join(", ")}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </aside>
      </div>
    </div>
  );
}
