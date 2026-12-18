import type { Locale } from "@/locale";
import Image from "next/image";
import type { Endorsement, Experience, Project } from "@/models";

interface ExperienceSectionProps {
  lang: Locale;
  experiences: Experience[];
  shopify?: Project;
  endorsements: Endorsement[];
}

export function ExperienceSection({
  lang,
  experiences,
  shopify,
  endorsements,
}: ExperienceSectionProps) {
  const fr = lang === "fr";
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-12">
      {/* Experiences */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          {fr ? "Expérience" : "Experience"}
        </h1>
      </div>

      <div className="mt-6 space-y-4">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--ink-primary)]">
                {exp.role}{" "}
                <span className="text-[var(--accent-burgundy)]">
                  · {exp.company}
                </span>
              </h2>
              <p className="font-mono text-xs text-[var(--ink-secondary)]">
                {exp.location} · {exp.period}
              </p>
            </div>

            {!exp.achievements.length && (
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {exp.summary}
              </p>
            )}

            <ul className="mt-3 space-y-1 text-sm leading-relaxed text-[var(--ink-primary)]">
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
          </article>
        ))}
      </div>

      {shopify && (
        <section className="block-section">
          <h2>{fr ? "Projet e-commerce" : "E-commerce project"}</h2>
          <article className="panel mt-5 p-5">
            <h3 className="font-bold">{shopify.title}</h3>
            <p className="muted mt-2 text-sm">{shopify.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {shopify.stack.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        </section>
      )}
      {/* General Endorsements Section Under Experiences */}
      {endorsements.length > 0 && (
        <div id="endorsements" className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              {fr ? "Recommandations" : "Endorsements"}
            </h2>
            <span className="font-mono text-xs text-[var(--ink-secondary)]">
              {fr
                ? "Avis de collègues et de responsables"
                : "Feedback from Colleagues & Managers"}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {endorsements.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-5"
              >
                <blockquote className="text-sm leading-relaxed italic text-[var(--ink-primary)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="mt-4 flex items-center gap-3.5 border-t border-[var(--border-stone)] pt-4">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--border-stone)] bg-[var(--bg-subtle)]">
                    {item.photoUrl ? (
                      <Image
                        src={item.photoUrl}
                        alt={item.author}
                        width={48}
                        height={48}
                        className="h-12 w-12 object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-[var(--accent-burgundy)]">
                        {item.author.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[var(--ink-primary)]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {item.role}
                      {item.company ? ` · ${item.company}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
