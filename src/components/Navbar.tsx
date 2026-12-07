"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
    name: string;
}

function getInitialDarkMode(): boolean {
    if (typeof window === "undefined") {
        return false;
    }
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function Navbar({ name }: NavbarProps) {
    const pathname = usePathname();
    const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
        window.localStorage.setItem("theme", isDark ? "dark" : "light");
    }, [isDark]);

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
                        onClick={() => setIsDark((prev) => !prev)}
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