"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { Locale } from "@/locale";

export function Navbar({
  lang,
  name,
  cv,
}: {
  lang: Locale;
  name: string;
  cv?: string;
}) {
  const path = usePathname();
  const fr = lang === "fr";
  const other = fr ? "en" : "fr";
  const home = "/" + lang;
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let theme = null;
      try {
        theme = localStorage.getItem("theme");
      } catch {}
      document.documentElement.classList.toggle(
        "dark",
        theme ? theme === "dark" : system.matches,
      );
    }
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-stone)] bg-[var(--bg-page)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-y-2 px-5 py-3 sm:px-6">
        <Link
          href={home}
          className="flex items-center gap-2 text-sm font-extrabold"
        >
          <Image
            src="/images/portrait-icon.png"
            width={36}
            height={36}
            alt=""
            unoptimized
            className="size-9 rounded-full object-cover ring-1 ring-[var(--border-stone)]"
          />
          {name}
        </Link>
        <nav
          aria-label={fr ? "Navigation principale" : "Main navigation"}
          className="order-last flex w-full items-center justify-between text-[13px] font-semibold sm:order-none sm:w-auto sm:gap-6 sm:text-sm"
        >
          <Link aria-current={path === home ? "page" : undefined} href={home}>
            {fr ? "Accueil" : "Home"}
          </Link>
          <Link href={home + "#projects"}>{fr ? "Projets" : "Projects"}</Link>
          <Link
            aria-current={path.endsWith("/experience") ? "page" : undefined}
            href={home + "/experience"}
          >
            {fr ? "Expérience" : "Experience"}
          </Link>
          <a href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-3 text-sm font-bold">
          {cv && (
            <a
              className="accent"
              download
              href={cv}
              aria-label={fr ? "Télécharger le CV" : "Download CV"}
            >
              CV ↓
            </a>
          )}
          <Link
            href={path.replace(/^\/(en|fr)/, "/" + other)}
            hrefLang={other}
            lang={other}
            aria-label={fr ? "Switch to English" : "Passer en français"}
          >
            {other.toUpperCase()}
          </Link>
          <button
            type="button"
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-[var(--border-stone)] text-xl"
            onClick={toggle}
          >
            <span className="dark:hidden">
              <span aria-hidden>☾</span>
              <span className="sr-only">
                {fr ? "Mode sombre" : "Dark mode"}
              </span>
            </span>
            <span className="hidden dark:inline">
              <span aria-hidden>☀</span>
              <span className="sr-only">
                {fr ? "Mode clair" : "Light mode"}
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
