import Image from "next/image";
import { codeToHtml, createCssVariablesTheme } from "shiki";
import type { CodeSnippet, DataTable, FlowStep, MediaItem } from "@/data/types";

/* Server-only building blocks for project sections. Highlighting runs at build
   time, so code blocks ship as plain HTML with zero client JavaScript. */

const theme = createCssVariablesTheme({ name: "soldering", variablePrefix: "--shiki-" });

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0" aria-label="System pipeline">
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col md:flex-1 md:flex-row md:items-center">
          <div className="flex-1 rounded-lg border border-border bg-bg-surface px-4 py-3">
            <p className="font-mono text-[11px] text-accent-code">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-0.5 text-sm font-semibold text-text-primary">{step.label}</p>
            {step.detail && <p className="mt-1 text-xs leading-snug text-text-muted">{step.detail}</p>}
          </div>
          {i < steps.length - 1 && (
            <span
              className="self-center px-1.5 py-0.5 font-mono text-accent-primary md:py-0"
              aria-hidden="true"
            >
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Table({ table }: { table: DataTable }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={table.caption}>
      <table className="w-full text-left text-sm">
        <caption className="border-b border-border bg-bg-surface px-4 py-2.5 text-left font-mono text-xs text-text-muted">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-b border-border">
            {table.columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-text-muted">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-2 ${j === 0 ? "font-medium text-text-primary" : "font-mono text-xs text-text-primary/85"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function Snippet({ snippet }: { snippet: CodeSnippet }) {
  const html = await codeToHtml(snippet.code.trim(), { lang: snippet.lang, theme });
  return (
    <figure className="overflow-hidden rounded-lg border border-border">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border bg-bg-surface px-4 py-2 font-mono text-xs">
        <span className="text-accent-code">{snippet.file}</span>
        {snippet.note && <span className="truncate text-text-muted">{snippet.note}</span>}
      </figcaption>
      <div className="code-block" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}

export function Figures({ media }: { media: MediaItem[] }) {
  const videos = media.filter((m) => m.type === "video" && m.width && m.height);
  const images = media.filter((m) => m.type === "image" && m.width && m.height);
  const diagrams = media.filter((m) => m.type === "diagram" && m.width && m.height);
  if (videos.length === 0 && images.length === 0 && diagrams.length === 0) return null;
  return (
    <div className="space-y-4">
      {/* Videos: full width, nothing downloads until the visitor presses play. */}
      {videos.map((m) => (
        <figure key={m.src} className="overflow-hidden rounded-lg border border-border bg-bg-surface">
          <video
            controls
            muted
            playsInline
            preload="none"
            poster={m.poster}
            width={m.width}
            height={m.height}
            aria-label={m.alt}
            className="h-auto w-full bg-black"
          >
            {m.srcWebm && <source src={m.srcWebm} type="video/webm" />}
            <source src={m.src} type="video/mp4" />
          </video>
          {m.caption && <figcaption className="px-4 py-3 text-sm text-text-muted">{m.caption}</figcaption>}
        </figure>
      ))}
      {/* Diagrams are SVG files: plain <img>, scales crisply at any size. */}
      {diagrams.map((m) => (
        <figure key={m.src} className="overflow-hidden rounded-lg border border-border bg-bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" className="h-auto w-full" />
          {m.caption && <figcaption className="px-4 py-3 text-sm text-text-muted">{m.caption}</figcaption>}
        </figure>
      ))}
      {images.length > 0 && (
        <div className={`grid gap-4 ${images.length > 1 ? "md:grid-cols-2" : ""}`}>
          {images.map((m) => (
            <figure
              key={m.src}
              className="self-start overflow-hidden rounded-lg border border-border bg-bg-surface"
              style={{ maxWidth: m.width }}
            >
              <Image
                src={m.src}
                alt={m.alt}
                width={m.width}
                height={m.height}
                sizes={images.length > 1 ? "(min-width: 768px) 420px, 100vw" : "(min-width: 1024px) 820px, 100vw"}
                className="h-auto w-full"
              />
              {m.caption && <figcaption className="px-4 py-3 text-sm text-text-muted">{m.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
