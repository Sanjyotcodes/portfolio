import { ReactNode } from "react";

/** Consistent page title block: title and intro line. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="px-4 pb-8 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <h1 className=" text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {title}
        </h1>
        {intro && <p className="mt-3 max-w-2xl text-text-muted">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
