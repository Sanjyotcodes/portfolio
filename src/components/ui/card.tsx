import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-bg-surface p-6 ${
        hover
          ? "transition-colors hover:border-accent-primary/40 hover:bg-bg-elevated"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
