"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import type { Pictogram as PictogramId, ProjectCategory, ProjectStatus } from "@/data/types";
import { Pictogram } from "@/components/boards/pictograms";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

/* ------------------------------------------------------------------
   Two boards, one bridge.
   Left: the hardware projects as chips on a PCB. Right: the software
   projects as modules on a systems board. Every project is its own block
   with its own little circuit; nothing is wired to anything else, except
   SEACURE, whose Arduino really does stream readings over USB serial to its
   Python model. That one cable is the bridge between the two boards.
------------------------------------------------------------------- */

export type BoardItem = {
  slug: string;
  ref: string;
  title: string;
  short: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  domains: string[];
  pictogram?: PictogramId;
  context?: string;
  /** Software modules: a small screenshot. */
  thumb?: string;
  /** Software modules: one-line stack. */
  stack?: string;
  bridge?: { label: string; detail: string };
};

type Box = { x: number; y: number; w: number; h: number };

type Geo = {
  id: "wide" | "tall";
  W: number;
  H: number;
  hw: Box;
  sw: Box;
  /** Chip slots on the PCB, by ref order (U1, U2…), in board coordinates. */
  chips: Box[];
  reserved: Box;
  /** Software module slots (S1, S2…), in software-board coordinates. */
  modules: Box[];
  /** SEACURE's software half, in software-board coordinates. */
  port: Box;
  /** J1 → edge of the PCB; cable; edge → port. All in canvas coordinates. */
  hwTrace: string;
  jack: { x: number; y: number; vertical: boolean };
  cable: string;
  swTrace: string;
  /** The whole route a data packet takes, chip to port. */
  packet: string;
  silk: { hw: [number, number]; sw: [number, number]; rev: [number, number] };
  f: { chip: number; flag: number; small: number; silk: number; mod: number; modSub: number; head: number; pict: number; pictFlag: number };
  layout: "stack" | "row";
};

const WIDE: Geo = {
  id: "wide",
  W: 1300,
  H: 700,
  hw: { x: 0, y: 0, w: 600, h: 600 },
  sw: { x: 700, y: 0, w: 600, h: 600 },
  chips: [
    { x: 330, y: 196, w: 216, h: 176 },
    { x: 56, y: 88, w: 200, h: 140 },
    { x: 56, y: 302, w: 200, h: 140 },
    { x: 330, y: 414, w: 216, h: 140 },
  ],
  reserved: { x: 330, y: 84, w: 216, h: 76 },
  modules: [
    { x: 166, y: 80, w: 196, h: 214 },
    { x: 382, y: 80, w: 196, h: 214 },
    { x: 166, y: 330, w: 196, h: 214 },
    { x: 382, y: 330, w: 196, h: 214 },
  ],
  port: { x: 22, y: 240, w: 122, h: 88 },
  hwTrace: "M546 284 H588",
  jack: { x: 594, y: 284, vertical: true },
  cable: "M600 284 C628 284 628 320 650 320 C672 320 672 284 700 284",
  swTrace: "M700 284 H722",
  packet: "M546 284 H600 C628 284 628 320 650 320 C672 320 672 284 700 284 H722",
  silk: { hw: [56, 44], sw: [740, 44], rev: [60, 582] },
  f: { chip: 15, flag: 19, small: 10.5, silk: 11.5, mod: 14.5, modSub: 10.5, head: 10, pict: 44, pictFlag: 54 },
  layout: "stack",
};

const TALL: Geo = {
  id: "tall",
  W: 600,
  H: 2100,
  hw: { x: 0, y: 0, w: 600, h: 1010 },
  sw: { x: 0, y: 1090, w: 600, h: 1010 },
  chips: [
    { x: 70, y: 100, w: 460, h: 200 },
    { x: 70, y: 340, w: 460, h: 160 },
    { x: 70, y: 530, w: 460, h: 160 },
    { x: 70, y: 720, w: 460, h: 150 },
  ],
  reserved: { x: 70, y: 900, w: 460, h: 62 },
  modules: [
    { x: 56, y: 150, w: 488, h: 180 },
    { x: 56, y: 356, w: 488, h: 180 },
    { x: 56, y: 562, w: 488, h: 180 },
    { x: 56, y: 768, w: 488, h: 180 },
  ],
  port: { x: 170, y: 26, w: 260, h: 92 },
  hwTrace: "M530 200 H560 V986 H300 V996",
  jack: { x: 300, y: 1004, vertical: false },
  cable: "M300 1010 C300 1036 334 1040 334 1050 C334 1060 300 1064 300 1090",
  swTrace: "M300 1090 V1116",
  packet: "M530 200 H560 V986 H300 V1010 C300 1036 334 1040 334 1050 C334 1060 300 1064 300 1090 V1116",
  silk: { hw: [56, 52], sw: [44, 1090 + 988], rev: [60, 996] },
  f: { chip: 30, flag: 34, small: 19, silk: 19, mod: 30, modSub: 19, head: 19, pict: 92, pictFlag: 104 },
  layout: "row",
};

const C = {
  board: "#0f3b2f",
  boardEdge: "#0a2a21",
  grid: "#17503f",
  copper: "#b88f45",
  copperLit: "#f2cf78",
  pad: "#d2b26a",
  silk: "#e3ece6",
  chipEdge: "#3a424b",
  pulse: "#fff4cf",
  sw: "#111a28",
  swEdge: "#0a101a",
  swGrid: "#1a2638",
  mod: "#172235",
  modHead: "#1d2b44",
  modEdge: "#33476b",
  modLit: "#93abff",
  swInk: "#e8edf7",
  swMuted: "#9fb0cc",
  amber: "#e2c27d",
};

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const TOUCH_QUERY = "(hover: none)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function wrap(text: string, max: number, lines = 2): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max && line) {
      out.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) out.push(line);
  if (out.length > lines) {
    const kept = out.slice(0, lines);
    kept[lines - 1] = kept[lines - 1].replace(/\s*\S*$/, "") + "…";
    return kept;
  }
  return out;
}

const subLabel = (p: BoardItem) =>
  p.status === "proposal" ? "Proposal · SIH 2026" : p.category === "hybrid" ? "Hardware + Software" : "Hardware";

type Handlers = {
  active: string;
  focus: string | null;
  onEnter: (slug: string) => void;
  onLeave: (slug: string) => void;
  onActivate: (slug: string) => void;
};

function linkProps(p: BoardItem, h: Handlers) {
  return {
    href: `/projects/${p.slug}`,
    "aria-label": `${p.ref}, ${p.title}: ${p.tagline}`,
    onMouseEnter: () => h.onEnter(p.slug),
    onMouseLeave: () => h.onLeave(p.slug),
    onFocus: () => h.onEnter(p.slug),
    onBlur: () => h.onLeave(p.slug),
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      h.onActivate(p.slug);
    },
    className: "bd-block cursor-pointer outline-none [&:focus-visible_.bd-body]:stroke-[#93abff] [&:focus-visible_.bd-body]:stroke-[3]",
  };
}

/** The little circuit that belongs to one chip only: two traces off its left side, ending in vias. */
function localTraces(c: Box) {
  const y1 = c.y + c.h * 0.36;
  const y2 = c.y + c.h * 0.64;
  return [
    `M${c.x} ${y1} H${c.x - 16} L${c.x - 28} ${y1 - 12}`,
    `M${c.x} ${y2} H${c.x - 16} L${c.x - 28} ${y2 + 12}`,
  ];
}

function Canvas({
  g,
  hardware,
  software,
  reserved,
  live,
  reducedMotion,
  h,
}: {
  g: Geo;
  hardware: BoardItem[];
  software: BoardItem[];
  reserved?: { label: string; note: string };
  live: boolean;
  reducedMotion: boolean;
  h: Handlers;
}) {
  const roughRef = useRef<SVGGElement>(null);
  const id = (n: string) => `${n}-${g.id}`;
  const tall = g.layout === "row";
  const bridgeItem = hardware.find((p) => p.bridge);
  const bridgeLit = !!bridgeItem && (h.focus === bridgeItem.slug || h.active === bridgeItem.slug);

  // Hand-drawn note on the wide board, drawn once with Rough.js.
  useEffect(() => {
    if (tall || !roughRef.current || roughRef.current.childNodes.length) return;
    let cancelled = false;
    import("roughjs").then(({ default: rough }) => {
      const group = roughRef.current;
      const svg = group?.ownerSVGElement;
      if (cancelled || !group || !svg || group.childNodes.length) return;
      const rc = rough.svg(svg);
      const opts = { stroke: "#b8361d", strokeWidth: 1.6, roughness: 1.3, bowing: 1.2, seed: 7 };
      group.appendChild(rc.ellipse(650, 302, 120, 76, opts));
      group.appendChild(rc.path("M598 640 C620 600 636 470 646 346", opts));
      group.appendChild(rc.path("M636 360 L646 344 L654 362", opts));
    });
    return () => {
      cancelled = true;
    };
  }, [tall]);

  const hwChips = hardware.map((p, i) => ({ p, c: { ...g.chips[i], x: g.chips[i].x + g.hw.x, y: g.chips[i].y + g.hw.y } }));
  const mods = software.map((p, i) => ({ p, c: { ...g.modules[i], x: g.modules[i].x + g.sw.x, y: g.modules[i].y + g.sw.y } }));
  const port = { ...g.port, x: g.port.x + g.sw.x, y: g.port.y + g.sw.y };
  const rs = { ...g.reserved, x: g.reserved.x + g.hw.x, y: g.reserved.y + g.hw.y };

  return (
    <svg
      viewBox={`0 0 ${g.W} ${g.H}`}
      className={`bd-canvas h-auto w-full ${g.id === "wide" ? "hidden lg:block" : "block lg:hidden"}`}
      data-geo={g.id}
      role="group"
      aria-label="Two boards. Left, a circuit board with each hardware project as a chip. Right, a systems board with each software project as a module. One cable joins them: SEACURE's Arduino sends readings over USB serial to its Python model."
    >
      <defs>
        <pattern id={id("pcb")} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.1" fill={C.grid} />
        </pattern>
        <pattern id={id("sys")} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={C.swGrid} strokeWidth="1" />
        </pattern>
        <linearGradient id={id("chip")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#272d34" />
          <stop offset="1" stopColor="#1b2026" />
        </linearGradient>
        {mods.map(({ p, c }) => (
          <clipPath key={p.slug} id={id(`clip-${p.slug}`)}>
            <rect x={thumbBox(c, tall).x} y={thumbBox(c, tall).y} width={thumbBox(c, tall).width} height={thumbBox(c, tall).height} rx="4" />
          </clipPath>
        ))}
      </defs>

      {/* ───────── Hardware PCB ───────── */}
      <rect x={g.hw.x + 6} y={g.hw.y + 6} width={g.hw.w - 12} height={g.hw.h - 12} rx="22" fill={C.board} stroke={C.boardEdge} strokeWidth="6" />
      <rect x={g.hw.x + 6} y={g.hw.y + 6} width={g.hw.w - 12} height={g.hw.h - 12} rx="22" fill={`url(#${id("pcb")})`} />
      {[
        [g.hw.x + 32, g.hw.y + 32],
        [g.hw.x + g.hw.w - 32, g.hw.y + 32],
        [g.hw.x + 32, g.hw.y + g.hw.h - 32],
        [g.hw.x + g.hw.w - 32, g.hw.y + g.hw.h - 32],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={tall ? 15 : 12} fill="#071c16" stroke={C.pad} strokeWidth="4" />
      ))}
      <g fill={C.silk} opacity="0.85" style={{ font: `500 ${g.f.silk}px var(--font-mono), monospace`, letterSpacing: "0.12em" }}>
        <text x={g.silk.hw[0]} y={g.silk.hw[1]}>HARDWARE · PROJECT BOARD</text>
        <text x={g.silk.rev[0]} y={g.silk.rev[1]} opacity="0.7">
          REV 2026
        </text>
      </g>

      {/* Reserved footprint: work that is coming */}
      {reserved && (
        <g role="img" aria-label={`Reserved footprint: ${reserved.label}, ${reserved.note.toLowerCase()}`}>
          {Array.from({ length: Math.floor((rs.w - 24) / (tall ? 34 : 20)) }, (_, k) => (
            <g key={k} fill="none" stroke={C.pad} strokeOpacity="0.5" strokeWidth="1.2">
              <rect x={rs.x + 14 + k * (tall ? 34 : 20)} y={rs.y - 12} width="8" height="9" rx="1" />
              <rect x={rs.x + 14 + k * (tall ? 34 : 20)} y={rs.y + rs.h + 3} width="8" height="9" rx="1" />
            </g>
          ))}
          <rect x={rs.x} y={rs.y} width={rs.w} height={rs.h} rx="6" fill="none" stroke={C.silk} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 5" />
          <text x={rs.x + rs.w / 2} y={rs.y + rs.h * 0.44} textAnchor="middle" fill={C.silk} opacity="0.9" style={{ font: `600 ${g.f.chip - 1}px var(--font-sans), sans-serif` }}>
            {reserved.label}
          </text>
          <text x={rs.x + rs.w / 2} y={rs.y + rs.h * 0.76} textAnchor="middle" fill={C.silk} opacity="0.65" style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}>
            {reserved.note}
          </text>
        </g>
      )}

      {/* Each chip's own circuit */}
      {hwChips.map(({ p, c }) => {
        const lit = h.focus === p.slug || h.active === p.slug;
        const paths = localTraces(c);
        return (
          <g key={`tr-${p.slug}`}>
            {paths.map((d, k) => (
              <path key={k} className="bd-trace" d={d} fill="none" stroke={lit ? C.copperLit : C.copper} strokeWidth={tall ? 4.5 : 3} strokeLinecap="round" />
            ))}
            {paths.map((d, k) => {
              const end = d.split(" L")[1].split(" ").map(Number);
              return <circle key={`v${k}`} cx={end[0]} cy={end[1]} r={tall ? 7 : 4.5} fill="#071c16" stroke={C.pad} strokeWidth={tall ? 3 : 2} />;
            })}
            {live && !reducedMotion && (
              <circle r={tall ? 5 : 3.2} fill={C.pulse} opacity={lit ? 1 : 0.75}>
                <animateMotion dur={lit ? "1.1s" : "2.6s"} repeatCount="indefinite" path={paths[1]} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
              </circle>
            )}
          </g>
        );
      })}

      {/* SEACURE → J1 */}
      {bridgeItem && (
        <>
          <path className="bd-trace" d={g.hwTrace} fill="none" stroke={bridgeLit ? C.copperLit : C.copper} strokeWidth={tall ? 5 : 3.5} strokeLinecap="round" strokeLinejoin="round" />
          {g.jack.vertical ? (
            <g>
              <rect x={g.jack.x - 8} y={g.jack.y - 40} width="14" height="80" rx="2" fill="#1b2026" stroke={C.pad} strokeWidth="1.5" />
              {Array.from({ length: 6 }, (_, k) => (
                <rect key={k} x={g.jack.x - 5} y={g.jack.y - 34 + k * 12} width="8" height="6" rx="1" fill={C.pad} />
              ))}
              <text x={g.jack.x - 2} y={g.jack.y + 58} textAnchor="middle" fill={C.silk} opacity="0.8" style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}>
                J1
              </text>
            </g>
          ) : (
            <g>
              <rect x={g.jack.x - 50} y={g.jack.y - 8} width="100" height="14" rx="2" fill="#1b2026" stroke={C.pad} strokeWidth="1.5" />
              {Array.from({ length: 7 }, (_, k) => (
                <rect key={k} x={g.jack.x - 44 + k * 13} y={g.jack.y - 5} width="7" height="8" rx="1" fill={C.pad} />
              ))}
              <text x={g.jack.x + 62} y={g.jack.y - 14} fill={C.silk} opacity="0.8" style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}>
                J1 · USB
              </text>
            </g>
          )}
        </>
      )}

      {/* Chips */}
      {hwChips.map(({ p, c }) => {
        const on = p.slug === h.active;
        const flag = p.ref === "U1";
        const proposal = p.status === "proposal";
        const along = c.w;
        const pinGap = tall ? 30 : 18;
        const pinCount = Math.floor((along - 30) / pinGap);
        const pinStart = (along - (pinCount - 1) * pinGap - 8) / 2;
        const titleSize = flag ? g.f.flag : g.f.chip;
        const pict = flag ? g.f.pictFlag : g.f.pict;
        const lines = wrap(p.short, tall ? 22 : flag ? 15 : 17);
        return (
          <a key={p.slug} {...linkProps(p, h)}>
            {Array.from({ length: pinCount }, (_, k) => (
              <g key={k} fill={C.pad}>
                <rect x={c.x + pinStart + k * pinGap} y={c.y - 9} width={tall ? 12 : 8} height="10" rx="1" />
                <rect x={c.x + pinStart + k * pinGap} y={c.y + c.h - 1} width={tall ? 12 : 8} height="10" rx="1" />
              </g>
            ))}
            <rect x={c.x + 5} y={c.y + 7} width={c.w} height={c.h} rx="6" fill="#06190f" opacity="0.55" />
            <rect
              className="bd-body"
              x={c.x}
              y={c.y}
              width={c.w}
              height={c.h}
              rx="6"
              fill={`url(#${id("chip")})`}
              stroke={on ? C.copperLit : C.chipEdge}
              strokeWidth={on ? 2.5 : 1.5}
              strokeDasharray={proposal && !on ? "7 5" : undefined}
              style={{ transition: "stroke 200ms" }}
            />
            <circle cx={c.x + (tall ? 22 : 15)} cy={c.y + (tall ? 22 : 15)} r={tall ? 7 : 4.5} fill="#0f1317" stroke="#444c55" />
            <text x={c.x + c.w - 12} y={c.y + 10 + g.f.small} textAnchor="end" fill="#8d97a1" style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}>
              {p.ref}
            </text>
            {p.pictogram &&
              (tall ? (
                <Pictogram id={p.pictogram} x={c.x + 34} y={c.y + (c.h - pict) / 2} size={pict} color={C.silk} strokeWidth={1.7} />
              ) : (
                <Pictogram id={p.pictogram} x={c.x + c.w / 2 - pict / 2} y={c.y + (flag ? 26 : 20)} size={pict} color={C.silk} strokeWidth={1.7} />
              ))}
            {lines.map((line, k) => (
              <text
                key={k}
                x={tall ? c.x + 160 : c.x + c.w / 2}
                y={tall ? c.y + c.h / 2 - 8 + (k - (lines.length - 1)) * titleSize * 1.1 : c.y + (flag ? 112 : 94) + k * titleSize * 1.15 - (lines.length - 1) * titleSize * 0.4}
                textAnchor={tall ? "start" : "middle"}
                fill="#f3f5f7"
                style={{ font: `600 ${titleSize}px var(--font-sans), sans-serif` }}
              >
                {line}
              </text>
            ))}
            <text
              x={tall ? c.x + 160 : c.x + c.w / 2}
              y={tall ? c.y + c.h / 2 + 30 : c.y + c.h - 14}
              textAnchor={tall ? "start" : "middle"}
              fill={proposal ? C.amber : "#9eb0a8"}
              style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}
            >
              {subLabel(p)}
            </text>
          </a>
        );
      })}

      {/* ───────── Bridge: one real cable ───────── */}
      <path className="bd-cable" d={g.cable} fill="none" stroke="#6f7a86" strokeWidth={tall ? 16 : 11} strokeLinecap="round" />
      <path className="bd-cable" d={g.cable} fill="none" stroke={bridgeLit ? C.copperLit : "#c9ced4"} strokeWidth={tall ? 3 : 2} strokeDasharray="2 5" strokeLinecap="round" />
      {!reducedMotion && live && (
        <circle className="bd-packet" r={tall ? 7 : 5} fill={C.copperLit} stroke="#7a5a1c" strokeWidth="1">
          <animateMotion dur={tall ? "3.2s" : "2.2s"} repeatCount="indefinite" path={g.packet} />
        </circle>
      )}
      {tall && (
        <text x={g.jack.x - 24} y={g.hw.h + 50} textAnchor="end" fill="#57534c" style={{ font: `500 ${g.f.small}px var(--font-mono), monospace` }}>
          USB serial · 115,200 baud
        </text>
      )}

      {/* ───────── Software systems board ───────── */}
      <rect x={g.sw.x + 6} y={g.sw.y + 6} width={g.sw.w - 12} height={g.sw.h - 12} rx="22" fill={C.sw} stroke={C.swEdge} strokeWidth="6" />
      <rect x={g.sw.x + 6} y={g.sw.y + 6} width={g.sw.w - 12} height={g.sw.h - 12} rx="22" fill={`url(#${id("sys")})`} />
      <text x={g.silk.sw[0]} y={g.silk.sw[1]} fill="#c9d6ec" opacity="0.85" style={{ font: `500 ${g.f.silk}px var(--font-mono), monospace`, letterSpacing: "0.12em" }}>
        SOFTWARE · SYSTEMS BOARD
      </text>
      <path className="bd-trace" d={g.swTrace} fill="none" stroke={bridgeLit ? C.copperLit : C.amber} strokeWidth={tall ? 4 : 2.5} strokeLinecap="round" />

      {/* SEACURE's software half */}
      {bridgeItem?.bridge && (
        <a {...linkProps(bridgeItem, h)} aria-label={`${bridgeItem.bridge.label}, the software half of ${bridgeItem.title}`}>
          <rect className="bd-body" x={port.x} y={port.y} width={port.w} height={port.h} rx="8" fill={C.mod} stroke={bridgeLit ? C.copperLit : C.amber} strokeWidth={bridgeLit ? 2.5 : 1.5} strokeDasharray={bridgeLit ? undefined : "5 4"} />
          <text x={port.x + 12} y={port.y + (tall ? 30 : 20)} fill={C.amber} style={{ font: `500 ${g.f.head}px var(--font-mono), monospace` }}>
            {`${bridgeItem.ref} · IN`}
          </text>
          <text x={port.x + 12} y={port.y + (tall ? 62 : 46)} fill={C.swInk} style={{ font: `600 ${g.f.mod}px var(--font-mono), monospace` }}>
            {bridgeItem.bridge.label}
          </text>
          <text x={port.x + 12} y={port.y + (tall ? 84 : 66)} fill={C.swMuted} style={{ font: `500 ${g.f.modSub - (tall ? 2 : 1)}px var(--font-mono), monospace` }}>
            {tall ? "SEACURE · Random Forest" : "SEACURE model"}
          </text>
        </a>
      )}

      {/* Modules */}
      {mods.map(({ p, c }) => {
        const on = p.slug === h.active;
        const lit = on || h.focus === p.slug;
        const t = thumbBox(c, tall);
        const nameX = tall ? t.x + t.width + 22 : c.x + 12;
        const nameY = tall ? c.y + 96 : t.y + t.height + 24;
        const sub = wrap(p.stack ?? "", tall ? 18 : 28, 2);
        return (
          <a key={p.slug} {...linkProps(p, h)}>
            <rect x={c.x + 4} y={c.y + 6} width={c.w} height={c.h} rx="8" fill="#05080d" opacity="0.5" />
            <rect className="bd-body" x={c.x} y={c.y} width={c.w} height={c.h} rx="8" fill={C.mod} stroke={lit ? C.modLit : C.modEdge} strokeWidth={lit ? 2.5 : 1.2} style={{ transition: "stroke 200ms" }} />
            <path d={`M${c.x} ${c.y + 8} a8 8 0 0 1 8 -8 H${c.x + c.w - 8} a8 8 0 0 1 8 8 V${c.y + (tall ? 38 : 26)} H${c.x} Z`} fill={C.modHead} />
            <text x={c.x + 12} y={c.y + (tall ? 26 : 17)} fill={C.swMuted} style={{ font: `500 ${g.f.head}px var(--font-mono), monospace` }}>
              {`${p.ref} · ${p.slug}`}
            </text>
            <circle className={reducedMotion ? undefined : "bd-led"} cx={c.x + c.w - (tall ? 22 : 14)} cy={c.y + (tall ? 19 : 13)} r={tall ? 6 : 4} fill="#7fd0a6" />
            {p.thumb ? (
              <image href={p.thumb} x={t.x} y={t.y} width={t.width} height={t.height} preserveAspectRatio="xMidYMin slice" clipPath={`url(#${id(`clip-${p.slug}`)})`} opacity={lit ? 1 : 0.88} />
            ) : (
              <rect x={t.x} y={t.y} width={t.width} height={t.height} rx="4" fill={C.modHead} />
            )}
            <rect x={t.x} y={t.y} width={t.width} height={t.height} rx="4" fill="none" stroke={C.modEdge} />
            {p.pictogram && !tall && (
              <g>
                <rect x={t.x + t.width - 34} y={t.y + t.height - 34} width="28" height="28" rx="5" fill={C.mod} stroke={C.modEdge} />
                <Pictogram id={p.pictogram} x={t.x + t.width - 30} y={t.y + t.height - 30} size={20} color={C.swInk} strokeWidth={2.4} />
              </g>
            )}
            <text x={nameX} y={nameY} fill={C.swInk} style={{ font: `600 ${g.f.mod}px var(--font-sans), sans-serif` }}>
              {p.short}
            </text>
            {sub.map((s, k) => (
              <text key={k} x={nameX} y={nameY + (tall ? 36 : 19) + k * g.f.modSub * 1.3} fill={C.swMuted} style={{ font: `500 ${g.f.modSub}px var(--font-mono), monospace` }}>
                {s}
              </text>
            ))}
          </a>
        );
      })}

      {/* Annotation, drawn by hand (Rough.js) on the wide board */}
      {!tall && (
        <g>
          <g ref={roughRef} className="bd-note" aria-hidden="true" />
          <text className="bd-note-text" x="584" y="650" textAnchor="end" fill="#57534c" style={{ font: `italic 500 14px var(--font-sans), sans-serif` }}>
            The only wire between the boards: SEACURE&apos;s Arduino streams
          </text>
          <text className="bd-note-text" x="584" y="670" textAnchor="end" fill="#57534c" style={{ font: `italic 500 14px var(--font-sans), sans-serif` }}>
            readings over USB serial (115,200 baud) to its Python model.
          </text>
        </g>
      )}
    </svg>
  );
}

function thumbBox(c: Box, tall: boolean) {
  if (tall) {
    const width = 200;
    return { x: c.x + 16, y: c.y + 52, width, height: 112 };
  }
  const width = c.w - 20;
  return { x: c.x + 10, y: c.y + 34, width, height: Math.round(width * 0.6) };
}

export function TwoBoards({
  hardware,
  software,
  reserved,
}: {
  hardware: BoardItem[];
  software: BoardItem[];
  reserved?: { label: string; note: string };
}) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION_QUERY).matches, () => true);
  const all = useMemo(() => [...hardware, ...software], [hardware, software]);
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(hardware[0]?.slug ?? software[0]?.slug);
  const [tapped, setTapped] = useState<string | null>(null);
  const [live, setLive] = useState(false);

  const shownSlug = hover ?? selected;
  const shown = all.find((p) => p.slug === shownSlug) ?? all[0];

  // Draw the boards in as they scroll into view, then start the signals.
  useGSAP(
    () => {
      if (reducedMotion) {
        setLive(true);
        return;
      }
      const svg = [...(root.current?.querySelectorAll<SVGSVGElement>(".bd-canvas") ?? [])].find(
        (s) => s.getBoundingClientRect().width > 0
      );
      if (!svg) {
        setLive(true);
        return;
      }
      const q = gsap.utils.selector(svg);
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out" },
        onComplete: () => setLive(true),
      });
      tl.from(q(".bd-block"), { opacity: 0, y: 14, duration: 0.5, stagger: 0.06 })
        .from(q(".bd-trace"), { drawSVG: 0, duration: 0.6, stagger: 0.02 }, "-=0.25")
        .from(q(".bd-cable"), { drawSVG: 0, duration: 0.7 }, "-=0.2");
      const note = q(".bd-note, .bd-note-text");
      if (note.length) tl.from(note, { opacity: 0, duration: 0.4 }, "-=0.1");
      ScrollTrigger.create({ trigger: svg, start: "top 80%", once: true, onEnter: () => tl.play() });
    },
    { scope: root, dependencies: [reducedMotion] }
  );

  const h: Handlers = {
    active: shownSlug,
    focus: hover ?? tapped,
    onEnter: (slug) => setHover(slug),
    onLeave: (slug) => {
      setHover(null);
      setSelected(slug);
    },
    // On touch screens the first tap selects a block; a second tap, or "Open", opens it.
    onActivate: (slug) => {
      if (window.matchMedia(TOUCH_QUERY).matches && selected !== slug) {
        setSelected(slug);
        setTapped(slug);
        return;
      }
      router.push(`/projects/${slug}`);
    },
  };

  const isSoftware = shown.category === "software";

  return (
    <div ref={root} className="border border-text-primary bg-bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
        <span>
          <span className="text-accent-primary">■</span> Hardware · {hardware.length ? `U1–U${hardware.length}` : ""}
          <span className="mx-3 text-border-hover">|</span>
          <span className="text-accent-secondary">■</span> Software · {software.length ? `S1–S${software.length}` : ""}
        </span>
        <span className="hidden sm:inline">Each block is its own project · one real link</span>
      </div>
      <div className="bg-bg-deep p-2 sm:p-4">
        <Canvas g={WIDE} hardware={hardware} software={software} reserved={reserved} live={live} reducedMotion={reducedMotion} h={h} />
        <Canvas g={TALL} hardware={hardware} software={software} reserved={reserved} live={live} reducedMotion={reducedMotion} h={h} />
      </div>

      {/* Inspector. On phones it docks to the bottom of the screen while the boards are in view. */}
      <aside
        className="sticky bottom-0 z-10 grid gap-3 border-t border-text-primary bg-bg-surface px-4 py-3 shadow-[0_-8px_24px_-16px_rgba(17,17,17,0.35)] sm:px-6 lg:static lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] lg:items-start lg:gap-8 lg:py-5 lg:shadow-none"
        aria-label="Selected project"
      >
        <div aria-live="polite" className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
            Selected · <span className={isSoftware ? "text-accent-secondary" : "text-accent-primary"}>{shown.ref}</span>
            {shown.status === "proposal" && <span className="ml-2 text-accent-code">Proposal</span>}
          </p>
          <h3 className="mt-1 truncate text-base font-semibold leading-snug text-text-primary lg:whitespace-normal lg:text-lg">{shown.title}</h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-text-muted lg:block">{shown.tagline}</p>
          <p className="mt-1 text-[11px] text-text-muted lg:hidden">Tap a block to select it, tap again to open.</p>
        </div>
        <div className="hidden lg:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">Fields</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {shown.domains.map((d) => (
              <li key={d} className="border border-border px-2 py-0.5 text-xs text-text-primary">
                {d}
              </li>
            ))}
          </ul>
          {shown.context && <p className="mt-3 text-xs text-text-muted">{shown.context}</p>}
        </div>
        <Link
          href={`/projects/${shown.slug}`}
          className="inline-flex items-center justify-center gap-1.5 self-start bg-text-primary px-4 py-2 text-sm font-semibold text-bg-surface transition-opacity hover:opacity-85 max-lg:absolute max-lg:right-4 max-lg:top-3"
        >
          Open <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}
