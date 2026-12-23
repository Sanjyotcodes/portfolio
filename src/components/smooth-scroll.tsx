"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/* Weighted, smooth wheel scrolling (Lenis). Touch scrolling stays native.
   Off for anyone who prefers reduced motion, and switched off live if that
   setting changes. Scrolls back to the top on every route change. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const start = () => {
      if (lenis || mq.matches) return;
      lenis = new Lenis({
        autoRaf: true,
        anchors: { offset: -72 },
        lerp: 0.12,
        wheelMultiplier: 0.95,
        // Let dialogs and horizontal scrollers handle their own scrolling.
        prevent: (node) => !!node.closest?.("[data-lenis-prevent], dialog"),
      });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
    const onChange = () => (mq.matches ? stop() : start());

    start();
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
