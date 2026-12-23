import { Mail } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { contact } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-text-primary/80 px-4 py-8 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-text-muted">
          <p>
            © {new Date().getFullYear()} {contact.name} ·{" "}
            <Link href="/terminal" className="font-mono text-accent-code hover:underline">
              $ exit
            </Link>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em]">Hardware by instinct · Software by intent</p>
        </div>
        <div className="flex items-center gap-1">
          <a
            href={`mailto:${contact.email}`}
            className="p-2 text-text-muted transition-colors hover:text-accent-code"
            aria-label="Email Sanjyot"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-text-muted transition-colors hover:text-accent-code"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-text-muted transition-colors hover:text-accent-code"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
