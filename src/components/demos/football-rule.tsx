"use client";

import { useId, useState } from "react";

/* The same six checks as fitness_label() in the project's app.py.
   Pass at least 4 → "Fit to play". Runs the rule only, not the trained models. */

const workRates = [
  { label: "Low/Low", value: 1 },
  { label: "Low/Medium", value: 1.5 },
  { label: "Medium/Low", value: 2 },
  { label: "Medium/Medium", value: 2.5 },
  { label: "Medium/High", value: 3 },
  { label: "High/Medium", value: 3.5 },
  { label: "High/High", value: 4 },
];

type Field = { key: Key; label: string; min: number; max: number; step: number; unit?: string };
type Key = "injury" | "pace" | "physic" | "minutes" | "history";

const fields: Field[] = [
  { key: "injury", label: "Days injured this season", min: 0, max: 90, step: 1, unit: "days" },
  { key: "pace", label: "Pace rating", min: 30, max: 99, step: 1 },
  { key: "physic", label: "Physique rating", min: 30, max: 99, step: 1 },
  { key: "minutes", label: "Career minutes played", min: 0, max: 12000, step: 100, unit: "min" },
  { key: "history", label: "Average days injured, past seasons", min: 0, max: 60, step: 1, unit: "days" },
];

export function FootballRuleDemo() {
  const id = useId();
  const [v, setV] = useState<Record<Key, number>>({
    injury: 15,
    pace: 66,
    physic: 74,
    minutes: 5700,
    history: 58,
  });
  const [workRate, setWorkRate] = useState(2.5);

  const checks = [
    { label: "Fewer than 30 injury days this season", pass: v.injury < 30 },
    { label: "Pace above 60", pass: v.pace > 60 },
    { label: "Physique above 60", pass: v.physic > 60 },
    { label: "Under 8,000 career minutes", pass: v.minutes < 8000 },
    { label: "Past-injury average under 20 days", pass: v.history < 20 },
    { label: "Work rate at least Medium/Low", pass: workRate >= 2 },
  ];
  const passed = checks.filter((c) => c.pass).length;
  const fit = passed >= 4;

  return (
    <div className="rounded-xl border border-border bg-bg-surface">
      <p className="border-b border-border px-5 py-3 font-mono text-xs text-accent-code">
        Demo with sample inputs · not medical advice
      </p>
      <div className="grid gap-6 p-5 md:grid-cols-2">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {fields.map((f) => (
            <div key={f.key}>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={`${id}-${f.key}`} className="text-sm text-text-primary">
                  {f.label}
                </label>
                <output htmlFor={`${id}-${f.key}`} className="font-mono text-sm tabular-nums text-text-primary">
                  {v[f.key].toLocaleString("en-IN")}
                  {f.unit && <span className="text-text-muted"> {f.unit}</span>}
                </output>
              </div>
              <input
                id={`${id}-${f.key}`}
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={v[f.key]}
                onChange={(e) => setV((old) => ({ ...old, [f.key]: Number(e.target.value) }))}
                className="mt-1.5 w-full accent-[var(--color-accent-primary)]"
              />
            </div>
          ))}
          <div>
            <label htmlFor={`${id}-wr`} className="text-sm text-text-primary">
              Work rate
            </label>
            <select
              id={`${id}-wr`}
              value={workRate}
              onChange={(e) => setWorkRate(Number(e.target.value))}
              className="mt-1.5 w-full rounded-md border border-border bg-bg-deep px-3 py-2 text-sm text-text-primary"
            >
              {workRates.map((w) => (
                <option key={w.label} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div aria-live="polite">
          <div
            className={`rounded-lg border px-4 py-4 text-center ${
              fit ? "border-success/40 bg-success/10" : "border-danger/40 bg-danger/10"
            }`}
          >
            <p className={`text-xl font-bold tracking-wide ${fit ? "text-success" : "text-danger"}`}>
              {fit ? "✓ Fit to play" : "✗ Not fit"}
            </p>
            <p className="mt-1 text-sm text-text-muted">
              {passed} of 6 checks passed · needs 4
            </p>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {checks.map((c) => (
              <li key={c.label} className="flex items-start gap-2">
                <span
                  className={`mt-0.5 font-mono text-xs ${c.pass ? "text-success" : "text-danger"}`}
                  aria-hidden="true"
                >
                  {c.pass ? "PASS" : "FAIL"}
                </span>
                <span className="text-text-primary">
                  {c.label}
                  <span className="sr-only">: {c.pass ? "passed" : "failed"}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
