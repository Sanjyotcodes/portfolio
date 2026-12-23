import { ReactNode } from "react";

/** Datasheet title block: section number, title and intro, over a ruled line. */
export function PageHeader({
  no,
  title,
  intro,
  children,
}: {
  /** Datasheet number, e.g. "§ 2". */
  no?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="px-4 pb-8 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-6xl border-b border-text-primary pb-8">
        {no && <p className="sheet-no">{no}</p>}
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.035em] text-text-primary sm:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">{intro}</p>}
        {children}
      </div>
    </header>
  );
}

/** Heading for a numbered section inside a page. */
export function SheetHeading({
  no,
  id,
  title,
  intro,
  aside,
}: {
  no: string;
  id: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="grid gap-4 border-t border-text-primary pt-5 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline">
      <p className="sheet-no">{no}</p>
      <div>
        <h2 id={id} className="text-3xl font-bold tracking-[-0.03em] text-text-primary sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-2xl leading-relaxed text-text-muted">{intro}</p>}
      </div>
      {aside && <div className="md:text-right">{aside}</div>}
    </div>
  );
}
