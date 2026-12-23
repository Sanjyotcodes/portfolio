"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** "I build …" with the object cycling through the fields of work. */
export function RotatingLine({ items }: { items: string[] }) {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % items.length), 2400);
    return () => window.clearInterval(id);
  }, [reduced, items.length]);

  const sentence = `I build ${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}.`;

  if (reduced) return <p className="text-lg text-text-primary sm:text-xl">{sentence}</p>;

  return (
    <p className="text-lg text-text-primary sm:text-xl">
      <span className="sr-only">{sentence}</span>
      <span aria-hidden="true" className="inline-flex items-baseline gap-2">
        I build
        <span className="relative inline-block min-w-[24ch] overflow-hidden align-bottom">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={items[i]}
              className="inline-block font-semibold text-accent-primary"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {items[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}
