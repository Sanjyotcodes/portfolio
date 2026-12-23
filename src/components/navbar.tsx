"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/projects", label: "Work" },
  { href: "/hardware-lab", label: "Hardware" },
  { href: "/software-lab", label: "Software" },
  { href: "/achievements", label: "Achievements" },
  { href: "/#about", label: "About" },
  { href: "/terminal", label: "Terminal" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  return (
    <nav
      className="sticky top-0 z-50 border-b border-text-primary/80 bg-bg-deep/90 backdrop-blur-md print:hidden"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-baseline gap-2" aria-label="Sanjyot Deshpande, home">
          <span className="text-[15px] font-semibold tracking-tight text-text-primary">Sanjyot Deshpande</span>
          <span className="hidden font-mono text-[11px] text-text-muted sm:inline">ECE · AI/ML</span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`relative px-2.5 py-1.5 text-sm transition-colors hover:text-text-primary ${
                isActive(href) ? "font-medium text-text-primary" : "text-text-muted"
              }`}
            >
              {label}
              {isActive(href) && (
                <span className="absolute inset-x-2.5 -bottom-[13px] h-0.5 bg-accent-code" aria-hidden="true" />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/recruiter"
            className="border border-text-primary bg-text-primary px-3.5 py-1.5 text-sm font-medium text-bg-surface transition-colors hover:bg-bg-surface hover:text-text-primary"
          >
            Recruiter Mode
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-text-muted transition-colors hover:bg-bg-elevated md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border px-4 pb-4 pt-2 md:hidden">
          {[{ href: "/", label: "Home" }, ...navLinks].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) || (href === "/" && pathname === "/") ? "page" : undefined}
              className={`block px-3 py-2.5 text-sm transition-colors hover:bg-bg-elevated ${
                isActive(href) ? "font-medium text-text-primary" : "text-text-muted"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
