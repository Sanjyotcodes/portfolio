import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { deriveStats } from "@/lib/derive-stats";

export const metadata: Metadata = {
  title: "Dashboard | Sanjyot Deshpande",
  description: "Counts of projects, boards, components and tools — computed from the project data, never typed in by hand.",
};

const segments = [
  { key: "hardware", label: "Hardware", color: "var(--color-accent-primary)" },
  { key: "hybrid", label: "Hardware + Software", color: "var(--color-accent-code)" },
  { key: "software", label: "Software", color: "var(--color-accent-secondary)" },
] as const;

export default function DashboardPage() {
  const s = deriveStats();

  // A tile only appears when its number can actually be derived (> 0).
  const tiles = [
    { label: "Projects", value: s.totalProjects, note: "total built" },
    { label: "Boards", value: s.boards.length, note: "confirmed so far" },
    { label: "Components", value: s.components.length, note: "sensors + actuators" },
    { label: "Languages", value: s.languages.length, note: "confirmed so far" },
    { label: "Debug entries", value: s.debugEntries, note: "problems logged + fixed" },
  ].filter((t) => t.value > 0);

  return (
    <main id="main-content" className="flex flex-col">
      <PageHeader
        path="dashboard"
        title="System Dashboard"
        intro="Every number here is counted from the project files when the site is built. Nothing is typed in by hand, and anything not yet confirmed is left out."
      />

      <div className="space-y-6 px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {tiles.map((t) => (
              <div key={t.label} className="rounded-xl border border-border bg-bg-surface p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">{t.label}</p>
                <p className="mt-2 text-4xl font-bold tabular-nums text-text-primary">{t.value}</p>
                <p className="mt-1 text-xs text-text-muted">{t.note}</p>
              </div>
            ))}
          </div>

          {/* Category split — one bar, every segment labelled with name + count */}
          <section className="rounded-xl border border-border bg-bg-surface p-5" aria-labelledby="split">
            <h2 id="split" className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Projects by type
            </h2>
            <div className="mt-4 flex h-3 gap-0.5 overflow-hidden rounded" aria-hidden="true">
              {segments.map((seg) =>
                s.byCategory[seg.key] > 0 ? (
                  <div
                    key={seg.key}
                    title={`${seg.label}: ${s.byCategory[seg.key]}`}
                    style={{ flexGrow: s.byCategory[seg.key], background: seg.color }}
                    className="first:rounded-l last:rounded-r"
                  />
                ) : null
              )}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {segments.map((seg) => (
                <li key={seg.key} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: seg.color }} aria-hidden="true" />
                  <span className="text-text-muted">{seg.label}</span>
                  <span className="font-semibold tabular-nums text-text-primary">{s.byCategory[seg.key]}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <ListPanel title="Boards" items={s.boards} accent="text-accent-primary" />
            <ListPanel title="Components" items={s.components} accent="text-accent-primary" />
            <ListPanel title="Languages" items={s.languages} accent="text-accent-secondary" />
            <ListPanel title="ML models" items={s.mlModels} accent="text-accent-secondary" />
          </div>

          {s.tags.length > 0 && (
            <section className="rounded-xl border border-border bg-bg-surface p-5" aria-labelledby="tags">
              <h2 id="tags" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Most-used tags
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.tags.map(([tag, count]) => (
                  <li
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-text-primary"
                  >
                    {tag}
                    <span className="font-mono text-xs text-text-muted">×{count}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

function ListPanel({ title, items, accent }: { title: string; items: string[]; accent: string }) {
  if (items.length === 0) return null;
  return (
    <section className="rounded-xl border border-border bg-bg-surface p-5">
      <h2 className="flex items-baseline justify-between font-mono text-xs uppercase tracking-wider text-text-muted">
        {title}
        <span className="tabular-nums text-text-primary">{items.length}</span>
      </h2>
      <ul className="mt-4 space-y-1.5 font-mono text-sm text-text-primary">
        {items.map((item) => (
          <li key={item}>
            <span className={accent}>›</span> {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
