/**
 * Shown wherever real content hasn't been supplied yet.
 * Keeps the page honest: no invented filler, no raw "[PLACEHOLDER" text.
 */
export function Pending({ label = "Details coming soon" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-dashed border-border px-2 py-0.5 font-mono text-xs text-text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-accent-code" aria-hidden="true" />
      {label}
    </span>
  );
}
