"use client";

import { useEffect, useRef, useState } from "react";

/* A small oscilloscope beside the name. Each channel is a simulated signal
   from hardware used in the projects: the PWM that drives a motor, the
   HC-SR04 echo pulse, a UART frame on the serial line, and an IR sensor
   crossing a black line. Moving the pointer over the screen places a probe
   cursor that reads the voltage at that point. Static under reduced motion. */

type ChannelId = "pwm" | "echo" | "uart" | "ir";

type Channel = {
  id: ChannelId;
  label: string;
  name: string;
  /** Volts per division and the voltage sitting on the centre line. */
  vdiv: number;
  offset: number;
  timebase: string;
  /** Voltage at screen position u (0–1) and time t (seconds). */
  volts: (u: number, t: number) => number;
  reading: (t: number) => string;
};

const DIV_X = 10;
const DIV_Y = 8;
const NAME = "SANJYOT";

const dutyAt = (t: number) => 0.5 + 0.32 * Math.sin(t * 0.7);
const distanceAt = (t: number) => 22 + 16 * Math.sin(t * 0.55); // cm
const charAt = (t: number) => NAME[Math.floor(t / 1.4) % NAME.length];

/** IR output dips while the sensor passes over a black line. */
function irVolts(u: number, t: number) {
  const x = u * 2 + t * 0.35; // screen shows 2 s of history, scrolling
  const pos = x % 1;
  const dip = Math.exp(-(((pos - 0.5) / 0.07) ** 2));
  const noise = Math.sin(x * 211) * 0.05 + Math.sin(x * 97 + 1.3) * 0.04;
  return 4.1 - 3.3 * dip + noise;
}

const CHANNELS: Channel[] = [
  {
    id: "pwm",
    label: "PWM",
    name: "Motor PWM",
    vdiv: 1,
    offset: 2.5,
    timebase: "1 ms/div",
    // Arduino's default PWM is about 490 Hz: five periods fill 10 ms.
    volts: (u, t) => (((u * 4.9 + t * 0.6) % 1) < dutyAt(t) ? 5 : 0),
    reading: (t) => `490 Hz · duty ${Math.round(dutyAt(t) * 100)}%`,
  },
  {
    id: "echo",
    label: "Echo",
    name: "Ultrasonic echo",
    vdiv: 1,
    offset: 2.5,
    timebase: "300 µs/div",
    // Screen spans 3 ms. ECHO stays high for the round trip: 58 µs per cm.
    volts: (u, t) => {
      const start = 0.08;
      const width = (distanceAt(t) * 58) / 3000;
      return u >= start && u < start + width ? 5 : 0;
    },
    reading: (t) => {
      const cm = distanceAt(t);
      return `${Math.round(cm * 58)} µs → ${Math.round(cm)} cm`;
    },
  },
  {
    id: "uart",
    label: "UART",
    name: "Serial frame",
    vdiv: 1,
    offset: 1.65,
    timebase: "10.9 µs/div",
    // 115,200 baud, 8N1: idle high, start bit, 8 data bits LSB first, stop bit.
    volts: (u, t) => {
      const bit = Math.floor((u - 0.1) / 0.08);
      if (bit < 0 || bit > 9) return 3.3;
      if (bit === 0) return 0;
      if (bit === 9) return 3.3;
      return (charAt(t).charCodeAt(0) >> (bit - 1)) & 1 ? 3.3 : 0;
    },
    reading: (t) => {
      const c = charAt(t);
      return `115200 8N1 · '${c}' 0x${c.charCodeAt(0).toString(16).toUpperCase()}`;
    },
  },
  {
    id: "ir",
    label: "IR",
    name: "IR sensor (A0)",
    vdiv: 1,
    offset: 2.5,
    timebase: "200 ms/div",
    volts: irVolts,
    reading: (t) => `analogRead ${Math.round((irVolts(1, t) / 5) * 1023)}`,
  },
];

const COLORS = {
  screen: "#0c1714",
  grid: "#1c332b",
  axis: "#2d4d42",
  trace: "#8ff0b6",
  cursor: "#f2cf78",
};

export function HeroScope() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [channel, setChannel] = useState<ChannelId>("pwm");
  const [reading, setReading] = useState(() => CHANNELS[0].reading(0));
  const [probe, setProbe] = useState<string | null>(null);
  const channelRef = useRef<ChannelId>("pwm");
  const cursorRef = useRef<number | null>(null);
  const pinnedRef = useRef(false); // visitor picked a channel: stop auto-cycling
  const redrawRef = useRef<() => void>(() => {});
  const probeResetRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const frozenT = 2.2; // the moment shown when motion is reduced
    let lastCycle = 0;
    let lastReading = "";
    let lastProbe = "";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(reduced ? frozenT : (performance.now() - start) / 1000);
    };

    const draw = (t: number) => {
      const ch = CHANNELS.find((c) => c.id === channelRef.current)!;
      const dx = w / DIV_X;
      const dy = h / DIV_Y;
      ctx.fillStyle = COLORS.screen;
      ctx.fillRect(0, 0, w, h);

      // Graticule
      ctx.lineWidth = 1;
      ctx.strokeStyle = COLORS.grid;
      ctx.beginPath();
      for (let i = 1; i < DIV_X; i++) {
        ctx.moveTo(Math.round(i * dx) + 0.5, 0);
        ctx.lineTo(Math.round(i * dx) + 0.5, h);
      }
      for (let j = 1; j < DIV_Y; j++) {
        ctx.moveTo(0, Math.round(j * dy) + 0.5);
        ctx.lineTo(w, Math.round(j * dy) + 0.5);
      }
      ctx.stroke();
      ctx.strokeStyle = COLORS.axis;
      ctx.beginPath();
      const cx = Math.round(w / 2) + 0.5;
      const cy = Math.round(h / 2) + 0.5;
      for (let i = 0; i <= DIV_X * 5; i++) {
        const x = Math.round((i * dx) / 5) + 0.5;
        ctx.moveTo(x, cy - 3);
        ctx.lineTo(x, cy + 3);
      }
      for (let j = 0; j <= DIV_Y * 5; j++) {
        const y = Math.round((j * dy) / 5) + 0.5;
        ctx.moveTo(cx - 3, y);
        ctx.lineTo(cx + 3, y);
      }
      ctx.stroke();

      // Trace
      const toY = (v: number) => h / 2 - ((v - ch.offset) / ch.vdiv) * dy;
      ctx.save();
      ctx.strokeStyle = COLORS.trace;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.shadowColor = COLORS.trace;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let x = 0; x <= w; x++) {
        const y = toY(ch.volts(x / w, t));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Probe cursor
      const cur = cursorRef.current;
      if (cur !== null) {
        const x = Math.round(cur * w) + 0.5;
        ctx.strokeStyle = COLORS.cursor;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
        ctx.setLineDash([]);
        const v = ch.volts(cur, t);
        ctx.fillStyle = COLORS.cursor;
        ctx.beginPath();
        ctx.arc(x, toY(v), 4, 0, Math.PI * 2);
        ctx.fill();
        const pv = `${v.toFixed(2)} V`;
        if (pv !== lastProbe) {
          lastProbe = pv;
          setProbe(pv);
        }
      }

      const r = ch.reading(t);
      if (r !== lastReading) {
        lastReading = r;
        setReading(r);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const t = (now - start) / 1000;
      // Cycle channels every 6 s until the visitor takes over.
      if (!pinnedRef.current && cursorRef.current === null && t - lastCycle > 6) {
        lastCycle = t;
        const i = CHANNELS.findIndex((c) => c.id === channelRef.current);
        const next = CHANNELS[(i + 1) % CHANNELS.length].id;
        channelRef.current = next;
        setChannel(next);
      }
      draw(t);
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!reduced && !raf && visible) raf = requestAnimationFrame(tick);
    };

    probeResetRef.current = () => {
      lastProbe = "";
    };
    redrawRef.current = () => draw(reduced ? frozenT : (performance.now() - start) / 1000);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      if (visible) startLoop();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible) startLoop();
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const pick = (id: ChannelId) => {
    pinnedRef.current = true;
    channelRef.current = id;
    setChannel(id);
    setReading(CHANNELS.find((c) => c.id === id)!.reading(0));
    redrawRef.current();
  };

  const onPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorRef.current = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    redrawRef.current();
  };
  const onLeave = () => {
    cursorRef.current = null;
    setProbe(null);
    probeResetRef.current();
    redrawRef.current();
  };

  const ch = CHANNELS.find((c) => c.id === channel)!;

  return (
    <figure className="w-full max-w-[520px] rounded-2xl border border-[#26332f] bg-[#131c19] p-3 shadow-[0_18px_40px_-24px_rgba(12,23,20,0.6)]">
      <div className="flex items-center justify-between gap-3 px-1 pb-2 font-mono text-[11px] text-[#c9d6cf]">
        <span className="flex items-center gap-2">
          <span className="rounded bg-[#8ff0b6] px-1.5 py-0.5 font-medium text-[#0c1714]">CH1</span>
          <span>{ch.name}</span>
        </span>
        <span className="text-right" aria-live="polite">
          {reading}
        </span>
      </div>

      <canvas
        ref={canvasRef}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={onLeave}
        className="block aspect-[5/3] w-full touch-none cursor-crosshair rounded-lg"
        role="img"
        aria-label={`Oscilloscope showing a simulated ${ch.name.toLowerCase()} signal: ${reading}.`}
      />

      <div className="flex items-center justify-between gap-3 px-1 pt-2 font-mono text-[11px] text-[#93a69c]">
        <span>
          {ch.vdiv} V/div · {ch.timebase}
        </span>
        <span className="text-[#f2cf78]">{probe ? `Probe ${probe}` : "Move to probe"}</span>
      </div>

      <div className="mt-2 grid grid-cols-4 gap-1.5" role="group" aria-label="Signal">
        {CHANNELS.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === channel}
            onClick={() => pick(c.id)}
            className={`rounded-md border px-2 py-1.5 font-mono text-xs transition-colors ${
              c.id === channel
                ? "border-[#8ff0b6] bg-[#8ff0b6]/10 text-[#e8f7ee]"
                : "border-[#2c3a35] text-[#a9bab1] hover:border-[#4b5e57] hover:text-[#e8f7ee]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <figcaption className="sr-only">
        Simulated signals from hardware used in these projects. Move across the screen to read the voltage.
      </figcaption>
    </figure>
  );
}
