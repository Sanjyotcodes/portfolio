import { ArrowUpRight } from "lucide-react";

/** "Open live app" link for builds people can try right now. */
export function LiveLink({ href, label = "Open live app" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-accent-link hover:underline"
    >
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}
