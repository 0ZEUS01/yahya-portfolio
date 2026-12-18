"use client";
import { useState } from "react";
import type { Project } from "@/models";
import type { Locale } from "@/locale";
import { ProjectMedia } from "./ProjectMedia";
export function ProjectList({
  projects,
  lang,
}: {
  projects: Project[];
  lang: Locale;
}) {
  const fr = lang === "fr";
  const [tech, setTech] = useState("");
  const [expanded, setExpanded] = useState(false);
  const choices = Array.from(new Set(projects.flatMap((p) => p.stack))).sort();
  const results = projects.filter((p) => !tech || p.stack.includes(tech));
  return (
    <section className="block-section">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2>{fr ? "Autres projets" : "Other projects"}</h2>
        <select
          value={tech}
          onChange={(e) => {
            setTech(e.target.value);
            setExpanded(false);
          }}
          aria-label={fr ? "Filtrer par technologie" : "Filter by technology"}
          className="max-w-full rounded-lg border border-[var(--border-stone)] bg-[var(--bg-card)] p-2 text-sm"
        >
          <option value="">
            {fr ? "Toutes les technologies" : "All technologies"}
          </option>
          {choices.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div
        className="mt-5 divide-y divide-[var(--border-stone)]"
        aria-live="polite"
      >
        {results.slice(0, expanded ? results.length : 4).map((p) => (
          <article key={p.id} className="flex items-center gap-4 py-5">
            {(p.imageUrl || p.demoVideoUrl) && (
              <div className="w-24 shrink-0 sm:w-36">
                <ProjectMedia
                  lang={lang}
                  title={p.title}
                  imageUrl={p.imageUrl}
                  videoUrl={p.demoVideoUrl}
                />
              </div>
            )}
            <div>
              <h3 className="font-bold">{p.title}</h3>
              <p className="muted mt-1 text-sm">{p.tagline}</p>
              <p className="accent mt-2 font-mono text-xs">
                {p.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>
      {results.length > 4 && (
        <button
          className="btn"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded
            ? fr
              ? "Réduire"
              : "Show less"
            : (fr ? "Voir les autres projets" : "Show more projects") +
              " (" +
              (results.length - 4) +
              ")"}
        </button>
      )}
    </section>
  );
}
