"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface TabItem {
  id: string;
  title: string;
  content: ReactNode;
}

/**
 * Accessible tabs (WAI-ARIA pattern): arrow keys / Home / End move between tabs.
 * Horizontal scroll on small screens instead of wrapping into a mess.
 */
export function SectionTabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function focusTab(index: number) {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowRight") focusTab(active + 1);
    else if (e.key === "ArrowLeft") focusTab(active - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(items.length - 1);
    else return;
    e.preventDefault();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Project sections"
        className="-mx-4 flex gap-1 overflow-x-auto border-b border-border px-4 sm:mx-0 sm:px-0"
      >
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`relative shrink-0 whitespace-nowrap px-3 py-2.5 font-mono text-xs transition-colors sm:text-sm ${
                selected ? "text-accent-primary" : "text-text-muted hover:text-text-primary"
              }`}
            >
              <span className="mr-1 text-text-muted">{String(i + 1).padStart(2, "0")}</span>
              {item.title}
              {selected && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 bg-accent-primary" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {items.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="pt-6 focus-visible:outline-offset-4"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
