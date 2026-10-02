"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { INK, iconStages, nameOneLine, nameTwoLines, type Pt } from "./shapes";

/* Home-page intro: pixels draw five skill icons (hardware → software),
   then reassemble into the name, then the page fades in.
   Shown once per browser session; skipped for reduced motion and no-JS
   (see the gate script in layout.tsx and .intro-overlay in globals.css). */

const KEY = "sd-intro";

function shouldSkip(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
const noopSubscribe = () => () => {};

// Timing (ms)
const ENTER = 420;
const MORPH = 300;
const HOLD = 230;
const NAME_MORPH = 440;
const NAME_HOLD = 650;
const FADE = 450;

type Target = { x: number; y: number; a: number };
type Frame = { targets: Target[]; color: [number, number, number]; size: number; label: string; labelY: number };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Place a pixel shape centred on screen and assign it to `count` particles. */
function frameFor(
  pts: Pt[],
  cell: number,
  w: number,
  h: number,
  count: number,
  color: [number, number, number],
  label: string,
  rand: () => number
): Frame {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const bw = (Math.max(...xs) - minX + 1) * cell;
  const bh = (Math.max(...ys) - minY + 1) * cell;
  const ox = (w - bw) / 2;
  const oy = (h - bh) / 2 - h * 0.04;
  const cx = w / 2;
  const cy = oy + bh / 2;
  // Order by angle round the centre so morphs sweep rather than scramble.
  const placed = pts
    .map(([x, y]) => ({ x: ox + (x - minX) * cell, y: oy + (y - minY) * cell }))
    .sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  const targets: Target[] = [];
  for (let i = 0; i < count; i++) {
    if (i < placed.length) targets.push({ ...placed[i], a: 1 });
    else {
      const p = placed[Math.floor(rand() * placed.length)];
      targets.push({ x: p.x, y: p.y, a: 0 });
    }
  }
  return { targets, color, size: cell * 0.8, label, labelY: oy + bh + Math.max(28, cell * 2) };
}

export function PixelIntro() {
  const skip = useSyncExternalStore(noopSubscribe, shouldSkip, () => false);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (skip) return;
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!canvas || !overlay || !label) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    const wide = w >= 900;
    const name = wide ? nameOneLine : nameTwoLines;
    const nameCols = wide ? 101 : 53;
    const iconCell = Math.max(7, Math.min(18, Math.min(w, h) / 28));
    const nameCell = Math.max(4, Math.min(wide ? 13 : 11, (w * (wide ? 0.82 : 0.88)) / nameCols));

    const count = Math.max(name.length, ...iconStages.map((s) => s.pts.length));
    const frames: Frame[] = [
      ...iconStages.map((s) => frameFor(s.pts, iconCell, w, h, count, s.color, s.label, rand)),
      frameFor(name, nameCell, w, h, count, INK, "", rand),
    ];
    // Particles start scattered and invisible.
    const start: Frame = {
      targets: frames[0].targets.map(() => ({ x: rand() * w, y: rand() * h, a: 0 })),
      color: frames[0].color,
      size: iconCell * 0.5,
      label: "",
      labelY: frames[0].labelY,
    };

    // Build the timeline: [from, to, duration, hold]
    const steps: { from: Frame; to: Frame; dur: number; hold: number }[] = [];
    steps.push({ from: start, to: frames[0], dur: ENTER, hold: HOLD });
    for (let i = 1; i < frames.length; i++) {
      const isName = i === frames.length - 1;
      steps.push({ from: frames[i - 1], to: frames[i], dur: isName ? NAME_MORPH : MORPH, hold: isName ? NAME_HOLD : HOLD });
    }

    let raf = 0;
    let finished = false;
    let shownLabel = "";
    const t0 = performance.now();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const setLabel = (text: string, y: number) => {
      if (text === shownLabel) return;
      shownLabel = text;
      label.style.opacity = "0";
      window.setTimeout(() => {
        label.textContent = text;
        label.style.top = `${y}px`;
        label.style.opacity = text ? "1" : "0";
      }, 90);
    };

    const draw = (from: Frame, to: Frame, k: number) => {
      ctx.clearRect(0, 0, w, h);
      const e = ease(k);
      const size = from.size + (to.size - from.size) * e;
      const [r, g, b] = from.color.map((c, i) => Math.round(c + (to.color[i] - c) * e));
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      for (let i = 0; i < count; i++) {
        const a = from.targets[i];
        const z = to.targets[i];
        const alpha = a.a + (z.a - a.a) * e;
        if (alpha < 0.02) continue;
        ctx.globalAlpha = alpha;
        const x = a.x + (z.x - a.x) * e;
        const y = a.y + (z.y - a.y) * e;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      overlay.style.opacity = "0";
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        document.documentElement.style.overflow = prevOverflow;
        setDone(true);
      }, FADE);
    };
    finishRef.current = finish;

    const tick = (now: number) => {
      let t = now - t0;
      for (const s of steps) {
        if (t < s.dur) {
          draw(s.from, s.to, t / s.dur);
          setLabel(s.to.label, s.to.labelY);
          raf = requestAnimationFrame(tick);
          return;
        }
        t -= s.dur;
        if (t < s.hold) {
          draw(s.from, s.to, 1);
          setLabel(s.to.label, s.to.labelY);
          raf = requestAnimationFrame(tick);
          return;
        }
        t -= s.hold;
      }
      finish();
    };
    raf = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") return; // let keyboard users reach the skip button
      finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [skip]);

  if (skip || done) return null;

  return (
    <div
      ref={overlayRef}
      className="intro-overlay fixed inset-0 z-[60] bg-bg-deep transition-opacity duration-[450ms] ease-out"
      onClick={() => finishRef.current()}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <p
        ref={labelRef}
        aria-hidden="true"
        className="absolute inset-x-0 text-center text-base font-medium text-text-muted opacity-0 transition-opacity duration-150"
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finishRef.current();
        }}
        className="absolute bottom-6 right-6 rounded-md border border-border bg-bg-surface px-3 py-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        Skip intro
      </button>
    </div>
  );
}
