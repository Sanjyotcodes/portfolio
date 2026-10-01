import { Mail } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { contact } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border px-4 py-8 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} {contact.name} ·{" "}
          <Link href="/terminal" className="font-mono text-accent-code hover:underline">
            $ exit
          </Link>
        </p>
        <div className="flex items-center gap-1">
          <a
            href={`mailto:${contact.email}`}
            className="rounded-md p-2 text-text-muted transition-colors hover:text-accent-primary"
            aria-label="Email Sanjyot"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md p-2 text-text-muted transition-colors hover:text-accent-primary"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md p-2 text-text-muted transition-colors hover:text-accent-primary"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
