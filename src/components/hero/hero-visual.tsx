"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { HeroScope } from "@/components/hero-scope";
import type { SceneChip } from "@/components/hero/pcb-scene";

// three.js and React Three Fiber load only when the 3D board is actually shown.
const PcbScene = dynamic(() => import("@/components/hero/pcb-scene"), { ssr: false });

function canUse3D() {
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Hero visual: a 3D circuit board on large screens, the oscilloscope everywhere else. */
export function HeroVisual({ chips }: { chips: SceneChip[] }) {
  const [mode, setMode] = useState<"pending" | "3d" | "scope">("pending");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const decide = () => setMode(canUse3D() ? "3d" : "scope");
    // Wait for idle time so the 3D bundle never competes with the first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(decide) : window.setTimeout(decide, 200);
    return () => {
      if (!w.requestIdleCallback) window.clearTimeout(id);
    };
  }, []);

  const label = chips.find((c) => c.slug === hovered);
  return (
    <>
      {/* Phones and tablets: the oscilloscope. */}
      <div className="w-full lg:hidden">
        <HeroScope />
      </div>
      {/* Laptops: the 3D board, or the oscilloscope if 3D isn't possible here. */}
      <div className="hidden w-full lg:block">
        {mode === "scope" ? (
          <HeroScope />
        ) : (
          <figure className="relative w-full">
            <div className="relative aspect-[5/4] w-full">
              {mode === "3d" && <PcbScene chips={chips} onHoverChange={setHovered} />}
            </div>
            <figcaption className="mt-2 flex items-center justify-between gap-3 border-t border-border pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
              <span>{label ? `${label.ref} · ${label.label}` : "Hardware board · 3D"}</span>
              <span>{label ? "Click to open" : "Move to tilt · hover a chip"}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </>
  );
}
