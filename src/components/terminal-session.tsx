"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export interface TermLine {
  text: string;
  /** Rendered as a wrapping row of unbreakable items (e.g. `ls` output). */
  items?: string[];
  href?: string;
  tone?: "muted" | "accent" | "teal";
}
export interface TermStep {
  cmd: string;
  output: TermLine[];
}

const TYPE_MS = 38; // per character
const PAUSE_MS = 450; // after each command's output

const toneClass: Record<NonNullable<TermLine["tone"]>, string> = {
  muted: "text-text-muted",
  accent: "text-accent-primary",
  teal: "text-accent-secondary",
};

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getMotion() {
  return window.matchMedia(MOTION_QUERY).matches;
}

export function TerminalSession({ steps }: { steps: TermStep[] }) {
  // step = index of the command being typed; chars = how much of it is typed;
  // shown = whether that step's output is visible yet.
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [shown, setShown] = useState(false);
  const [skipped, setSkipped] = useState(false);
  // Respect reduced motion: render the whole session immediately.
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, () => false);
  const instant = skipped || reducedMotion;

  const done = instant || step >= steps.length;

  useEffect(() => {
    if (done) return;
    const current = steps[step].cmd;
    let t: ReturnType<typeof setTimeout>;
    if (chars < current.length) {
      t = setTimeout(() => setChars((c) => c + 1), TYPE_MS);
    } else if (!shown) {
      t = setTimeout(() => setShown(true), 180);
    } else {
      t = setTimeout(() => {
        setStep((s) => s + 1);
        setChars(0);
        setShown(false);
      }, PAUSE_MS);
    }
    return () => clearTimeout(t);
  }, [done, step, chars, shown, steps]);

  const visible = done ? steps : steps.slice(0, step + 1);

  return (
    <div className="dark-scope overflow-hidden rounded-xl border border-border bg-bg-deep shadow-xl shadow-black/15">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-border bg-bg-surface px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-danger/80" />
          <span className="h-3 w-3 rounded-full bg-accent-code/80" />
          <span className="h-3 w-3 rounded-full bg-success/80" />
        </div>
        <p className="font-mono text-xs text-text-muted">sanjyot@portfolio: ~</p>
        {!done ? (
          <button
            type="button"
            onClick={() => setSkipped(true)}
            className="font-mono text-xs text-accent-link hover:underline"
          >
            skip ⏭
          </button>
        ) : (
          <span className="w-10" aria-hidden="true" />
        )}
      </div>

      {/* Screen reader users get the full transcript at once, not a typing stream */}
      <div className="sr-only">
        {steps.map((s, i) => (
          <div key={i}>
            <p>Command: {s.cmd}</p>
            {s.output.map((l, j) => (
              <p key={j}>{l.href ? <a href={l.href}>{l.text}</a> : l.text}</p>
            ))}
          </div>
        ))}
      </div>

      <div className="min-h-[420px] p-5 font-mono text-[13px] leading-relaxed sm:text-sm" aria-hidden="true">
        {visible.map((s, i) => {
          const isCurrent = !done && i === step;
          const typed = isCurrent ? s.cmd.slice(0, chars) : s.cmd;
          const showOutput = !isCurrent || shown;
          return (
            <div key={i} className="mb-3">
              <p>
                <span className="text-success">➜</span> <span className="text-accent-code">~</span>{" "}
                <span className="text-text-primary">{typed}</span>
                {isCurrent && !shown && <Cursor />}
              </p>
              {showOutput && (
                <div className="mt-1 space-y-0.5 pl-4">
                  {s.output.map((l, j) =>
                    l.items ? (
                      <p key={j} className={`flex flex-wrap gap-x-4 ${l.tone ? toneClass[l.tone] : ""}`}>
                        {l.items.map((item) => (
                          <span key={item} className="whitespace-nowrap">
                            {item}
                          </span>
                        ))}
                      </p>
                    ) : l.href ? (
                      <p key={j}>
                        <a
                          href={l.href}
                          tabIndex={-1}
                          target={l.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="text-accent-link underline-offset-2 hover:underline"
                        >
                          {l.text}
                        </a>
                      </p>
                    ) : (
                      <p key={j} className={`whitespace-pre-wrap ${l.tone ? toneClass[l.tone] : "text-text-primary/90"}`}>
                        {l.text}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>
          );
        })}
        {done && (
          <p>
            <span className="text-success">➜</span> <span className="text-accent-code">~</span> <Cursor />
          </p>
        )}
      </div>
    </div>
  );
}

function Cursor() {
  return <span className="ml-0.5 inline-block h-[1.1em] w-2 translate-y-[3px] animate-pulse bg-accent-primary" />;
}
