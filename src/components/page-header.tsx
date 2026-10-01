import { ReactNode } from "react";

/** Consistent page title block: a mono "path" eyebrow, title, and intro line. */
export function PageHeader({
  path,
  title,
  intro,
  children,
}: {
  path: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="px-4 pb-8 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs text-accent-code">~/{path}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {title}
        </h1>
        {intro && <p className="mt-3 max-w-2xl text-text-muted">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
