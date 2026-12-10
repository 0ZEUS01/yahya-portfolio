"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
    name: string;
}

function readThemeFromDom(): boolean {
    if (typeof document === "undefined") {
        return false;
    }
    return document.documentElement.classList.contains("dark");
}

export function Navbar({ name }: NavbarProps) {
    const pathname = usePathname();
    const [isDark, setIsDark] = useState<boolean>(readThemeFromDom);

    const handleToggleTheme = () => {
        setIsDark((prev) => {
            const next = !prev;
            document.documentElement.classList.toggle("dark", next);
            try {
                window.localStorage.setItem("theme", next ? "dark" : "light");
            } catch {
                // Ignore storage errors in restricted browser contexts
            }
            return next;
        });
    };

    const isExperiencePage = pathname === "/experience";

    return (
        <header className="sticky top-0 z-30 border-b border-[var(--border-stone)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Link
                    href="/"
                    className="text-sm font-bold tracking-wide text-[var(--ink-primary)] uppercase transition-colors hover:text-[var(--accent-burgundy)]"
                >
                    {name}
                </Link>

                <div className="flex items-center gap-6">
                    <nav
                        aria-label="Primary Navigation"
                        className="flex items-center gap-6 text-sm font-semibold"
                    >
                        <Link
                            href="/"
                            className={
                                !isExperiencePage
                                    ? "text-[var(--accent-burgundy)]"
                                    : "text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
                            }
                        >
                            HOME
                        </Link>
                        <Link
                            href="/experience"
                            className={
                                isExperiencePage
                                    ? "text-[var(--accent-burgundy)]"
                                    : "text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
                            }
                        >
                            EXPERIENCE
                        </Link>
                    </nav>

                    <button
                        type="button"
                        onClick={handleToggleTheme}
                        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                        className="cursor-pointer rounded-md border border-[var(--border-stone)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                    >
                        {isDark ? "☀ Light" : "☾ Dark"}
                    </button>
                </div>
            </div>
        </header>
    );
}