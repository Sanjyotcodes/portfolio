import { ReactNode } from "react";

type BadgeVariant = "default" | "hardware" | "software" | "hybrid" | "status";

const variantStyles: Record<BadgeVariant, string> = {
  default: "border-border text-text-muted",
  hardware: "border-accent-primary/30 text-accent-primary bg-accent-primary/10",
  software: "border-accent-secondary/30 text-accent-secondary bg-accent-secondary/10",
  hybrid: "border-accent-code/30 text-accent-code bg-accent-code/10",
  status: "border-success/30 text-success bg-success/10",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
