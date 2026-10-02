"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/hardware-lab", label: "Hardware" },
  { href: "/software-lab", label: "Software" },
  { href: "/#about", label: "About" },
  { href: "/terminal", label: "Terminal" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  const linkClass = (href: string) =>
    `relative rounded-md px-3 py-1.5 text-sm transition-colors hover:text-text-primary ${
      isActive(href) ? "font-medium text-text-primary" : "text-text-muted"
    }`;

  return (
    <nav
      className="sticky top-0 z-50 border-b border-border bg-bg-deep/85 backdrop-blur-md print:hidden"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={linkClass(href)}>
              {label}
              {isActive(href) && (
                <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-accent-primary" aria-hidden="true" />
              )}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-text-muted transition-colors hover:bg-bg-elevated md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link
          href="/recruiter"
          className="rounded-md bg-text-primary px-3.5 py-1.5 text-sm font-medium text-bg-surface transition-opacity hover:opacity-85"
        >
          Recruiter Mode
        </Link>
      </div>

      {open && (
        <div className="border-t border-border px-4 pb-4 pt-2 md:hidden">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={`block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-bg-elevated ${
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
