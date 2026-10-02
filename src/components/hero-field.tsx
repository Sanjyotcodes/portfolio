"use client";

import { useEffect, useRef } from "react";

/* A faint dot grid behind the hero (same pixel language as the intro).
   Dots near the pointer light up green and fade back, leaving a short trail.
   Static when the visitor prefers reduced motion. */

const GAP = 24;
const RADIUS = 150;
const BASE: [number, number, number] = [203, 211, 220];
const LIT: [number, number, number] = [14, 92, 70];

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let energy = new Float32Array(0);
    let raf = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      energy = new Float32Array(cols * rows);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let active = false;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const e = energy[i];
          if (e > 0.01) active = true;
          const size = 2 + e * 5;
          const col = BASE.map((v, k) => Math.round(v + (LIT[k] - v) * e));
          ctx.fillStyle = `rgb(${col[0]}, ${col[1]}, ${col[2]})`;
          ctx.fillRect(c * GAP + 12 - size / 2, r * GAP + 12 - size / 2, size, size);
        }
      }
      return active;
    };

    const loop = () => {
      for (let i = 0; i < energy.length; i++) energy[i] *= 0.95;
      if (draw()) raf = requestAnimationFrame(loop);
      else running = false;
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (px < -RADIUS || py < -RADIUS || px > w + RADIUS || py > h + RADIUS) return;
      const c0 = Math.max(0, Math.floor((px - RADIUS) / GAP));
      const c1 = Math.min(cols - 1, Math.ceil((px + RADIUS) / GAP));
      const r0 = Math.max(0, Math.floor((py - RADIUS) / GAP));
      const r1 = Math.min(rows - 1, Math.ceil((py + RADIUS) / GAP));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const d = Math.hypot(c * GAP + 12 - px, r * GAP + 12 - py);
          if (d < RADIUS) {
            const i = r * cols + c;
            energy[i] = Math.max(energy[i], 1 - d / RADIUS);
          }
        }
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent_5%,black_60%)]"
    />
  );
}
