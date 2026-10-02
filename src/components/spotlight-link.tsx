"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

/** A card link with a soft highlight that follows the pointer. */
export function SpotlightLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <Link href={href} onPointerMove={onMove} className={`group/spot relative isolate ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(14, 92, 70, 0.09), transparent 60%)",
        }}
      />
      {children}
    </Link>
  );
}
