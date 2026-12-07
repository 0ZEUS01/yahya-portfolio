"use client";

import { useState } from "react";
import type { Endorsement, Experience } from "@/models";

interface ExperienceSectionProps {
  experiences: Experience[];
  endorsements: Endorsement[];
}

export function ExperienceSection({
  experiences,
  endorsements,
}: ExperienceSectionProps) {
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);

  const endorsementMap = new Map(endorsements.map((item) => [item.id, item]));
  const activeEndorsement = openPopupId
    ? endorsementMap.get(openPopupId) ?? endorsements[0]
    : null;

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-stone)] bg-[var(--bg-subtle)]/50 py-16"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Experience
          </h2>
          <span className="font-mono text-xs text-[var(--ink-secondary)]">
            Roles, Stack & Colleague Endorsements
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {experiences.map((exp, index) => {
            const targetId =
              exp.endorsementId && endorsementMap.has(exp.endorsementId)
                ? exp.endorsementId
                : endorsements[index % Math.max(endorsements.length, 1)]?.id;
            const isOpen = Boolean(targetId && openPopupId === targetId);

            return (
              <article
                key={exp.id}
                className="relative rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[var(--ink-primary)]">
                      {exp.role}{" "}
                      <span className="text-[var(--accent-burgundy)]">· {exp.company}</span>
                    </h3>
                    <p className="font-mono text-xs text-[var(--ink-secondary)]">
                      {exp.location} · {exp.period}
                    </p>
                  </div>

                  {targetId && (
                    <button
                      type="button"
                      onClick={() => setOpenPopupId(isOpen ? null : targetId)}
                      className="rounded-md border border-[var(--accent-burgundy)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-burgundy)] transition-colors hover:bg-[var(--accent-burgundy)] hover:text-white"
                    >
                      {isOpen ? "Hide Endorsement" : "Endorsement Popup"}
                    </button>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {exp.summary}
                </p>

                <ul className="mt-3 space-y-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                  {exp.achievements.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-burgundy)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {exp.stack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {isOpen && activeEndorsement && (
                  <div
                    role="dialog"
                    aria-label="Colleague or Manager Endorsement"
                    className="mt-4 rounded-lg border border-[var(--accent-burgundy)]/40 bg-[var(--bg-page)] p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-burgundy)]">
                        {activeEndorsement.relationship} Endorsement
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenPopupId(null)}
                        className="text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      >
                        Close ✕
                      </button>
                    </div>
                    <blockquote className="mt-2 text-sm italic text-[var(--ink-primary)]">
                      “{activeEndorsement.quote}”
                    </blockquote>
                    <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">
                        {activeEndorsement.author}
                      </strong>{" "}
                      — {activeEndorsement.role}, {activeEndorsement.company} (
                      {activeEndorsement.date})
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}