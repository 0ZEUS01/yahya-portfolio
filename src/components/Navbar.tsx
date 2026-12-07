"use client";

import Link from "next/link";

interface NavbarProps {
  name: string;
}

export function Navbar({ name }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-stone)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="#home"
          className="text-sm font-bold tracking-wide text-[var(--ink-primary)] uppercase transition-colors hover:text-[var(--accent-burgundy)]"
        >
          {name}
        </Link>

        <nav
          aria-label="Primary Sections"
          className="flex items-center gap-6 text-sm font-semibold"
        >
          <a
            href="#home"
            className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
          >
            HOME
          </a>
          <a
            href="#experience"
            className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
          >
            EXPERIENCE
          </a>
        </nav>
      </div>
    </header>
  );
}