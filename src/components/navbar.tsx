"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Terminal, LayoutDashboard, Cpu, Code2, FolderKanban } from "lucide-react";

const navLinks = [
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/hardware-lab", label: "Hardware", icon: Cpu },
  { href: "/software-lab", label: "Software", icon: Code2 },
  { href: "/terminal", label: "Terminal", icon: Terminal },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      className="sticky top-0 z-50 print:hidden border-b border-border bg-bg-deep/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-bold tracking-tight text-text-primary"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent-primary" aria-hidden="true" />
          <span>
            sanjyot<span className="text-accent-primary">.os</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-bg-elevated hover:text-text-primary ${
                isActive(href) ? "bg-bg-elevated text-text-primary" : "text-text-muted"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
          <Link
            href="/recruiter"
            className="ml-2 rounded-md border border-accent-primary/40 px-3 py-1.5 text-sm font-medium text-accent-primary transition-colors hover:bg-accent-primary/10"
          >
            Recruiter Mode
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-text-muted transition-colors hover:bg-bg-elevated md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border px-4 pb-4 pt-2 md:hidden">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-bg-elevated hover:text-text-primary ${
                isActive(href) ? "bg-bg-elevated text-text-primary" : "text-text-muted"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
          <Link
            href="/recruiter"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-md border border-accent-primary/40 px-3 py-2.5 text-center text-sm font-medium text-accent-primary transition-colors hover:bg-accent-primary/10"
          >
            Recruiter Mode
          </Link>
        </div>
      )}
    </nav>
  );
}
