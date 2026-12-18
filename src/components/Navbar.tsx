"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Locale } from "@/locale";

interface NavbarProps {
    lang: Locale;
    name: string;
}

function readThemeFromDom(): boolean {
    if (typeof document === "undefined") {
        return false;
    }
    return document.documentElement.classList.contains("dark");
}

export function Navbar({ name, lang }: NavbarProps) {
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

    const isExperiencePage = pathname === `/${lang}/experience`;
    const fr = lang === "fr";
    const other = fr ? "en" : "fr";

    return (
        <header className="sticky top-0 z-30 border-b border-[var(--border-stone)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
                <Link
                    href={`/${lang}`}
                    className="text-sm font-bold tracking-wide text-[var(--ink-primary)] uppercase transition-colors hover:text-[var(--accent-burgundy)]"
                >
                    {name}
                </Link>

                <div className="flex items-center gap-3 sm:gap-6">
                    <nav
                        aria-label={fr ? "Navigation principale" : "Primary navigation"}
                        className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold"
                    >
                        <Link
                            href={`/${lang}`}
                            className={
                                !isExperiencePage
                                    ? "text-[var(--accent-burgundy)]"
                                    : "text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
                            }
                        >
                            {fr ? "ACCUEIL" : "HOME"}
                        </Link>
                        <Link
                            href={`/${lang}/experience`}
                            className={
                                isExperiencePage
                                    ? "text-[var(--accent-burgundy)]"
                                    : "text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-burgundy)]"
                            }
                        >
                            {fr ? "EXPÉRIENCE" : "EXPERIENCE"}
                        </Link>
                    </nav>

                    <Link
                        href={`/${other}${isExperiencePage ? "/experience" : ""}`}
                        hrefLang={other}
                        aria-label={fr ? "Switch to English" : "Passer en français"}
                        lang={other}
                        className="font-mono text-sm font-bold text-[var(--accent-burgundy)] hover:underline"
                    >
                        {other.toUpperCase()}
                    </Link>
                    <button
                        type="button"
                        onClick={handleToggleTheme}
                        aria-label={fr ? (isDark ? "Activer le mode clair" : "Activer le mode sombre") : (isDark ? "Switch to light mode" : "Switch to dark mode")}
                        className="cursor-pointer rounded-md border border-[var(--border-stone)] bg-[var(--bg-card)] px-2 py-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                    >
                        {fr ? (isDark ? "☀ Clair" : "☾ Sombre") : (isDark ? "☀ Light" : "☾ Dark")}
                    </button>
                </div>
            </div>
        </header>
    );
}