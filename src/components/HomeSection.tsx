import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/locale";
import type { PortfolioData } from "@/models";
import { ProjectList } from "./ProjectList";
import { ProjectMedia } from "./ProjectMedia";
import { getCV } from "@/services/cv";

export function HomeSection({
  data,
  lang,
}: {
  data: PortfolioData;
  lang: Locale;
}) {
  const { profile, featuredProjects, otherProjects } = data;
  const fr = lang === "fr";
  const cv = getCV(lang);
  const skills = [
    ["Salesforce", "Apex, LWC, SOQL, Flow, Agentforce"],
    ["Back-end", "Java, Spring Boot, Python, FastAPI, Node.js"],
    ["Front-end", "Angular, React, Next.js, TypeScript"],
    [
      fr ? "Bases de données" : "Databases",
      "PostgreSQL, SQL Server, MySQL, MongoDB",
    ],
    ["DevOps", "Docker, Linux, Git, GitHub Actions"],
    [
      fr ? "IA locale" : "Local AI",
      fr
        ? "Ollama, appels d’outils, évaluation de modèles"
        : "Ollama, tool calling, model evaluation",
    ],
  ];
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-16">
      <section className="grid items-center gap-6 md:grid-cols-[1fr_30%] md:gap-12">
        <Image
          src={profile.photoUrl}
          alt={profile.name}
          width={320}
          height={340}
          priority
          sizes="(max-width:767px) 112px, 300px"
          className="row-start-1 size-28 rounded-full object-cover object-top outline-1 outline-offset-4 outline-[var(--border-stone)] md:col-start-2 md:h-auto md:w-full md:rounded-3xl"
        />
        <div className="md:col-start-1 md:row-start-1">
          <p className="muted flex items-center gap-2 font-mono text-xs">
            <span className="size-2 shrink-0 rounded-full bg-emerald-600" />
            {fr ? "Disponible" : "Open to work"} · {profile.location}
          </p>
          <h1 className="mt-5 text-5xl font-extrabold tracking-[-0.055em] sm:text-7xl">
            {profile.name}
          </h1>
          <p className="accent mt-3 text-lg font-bold sm:text-xl">
            {profile.headline}
          </p>
          <p className="muted mt-5 max-w-xl leading-relaxed">
            {fr
              ? "Chez Tanz der Kulturen e.V., j’administre Salesforce et le site WordPress. Je développe aussi des applications métier et des outils d’IA qui fonctionnent en local."
              : "I manage Salesforce and the WordPress site at Tanz der Kulturen e.V. I also build business applications and tools for running AI models locally."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a className="btn primary" href="#projects">
              {fr ? "Voir mes projets" : "View projects"} ↓
            </a>
            <a className="btn" href="#contact">
              {fr ? "Me contacter" : "Get in touch"}
            </a>
            {cv && (
              <>
                <a href={cv} className="btn" download>
                  {fr ? "Télécharger le CV" : "Download CV"} ↓
                </a>
                <a
                  className="accent text-sm underline"
                  target="_blank"
                  rel="noopener"
                  href={cv}
                >
                  {fr ? "Aperçu PDF" : "Preview PDF"}
                </a>
              </>
            )}
          </div>
        </div>
      </section>
      <section
        aria-label="Salesforce certifications"
        className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-[var(--border-stone)] py-5"
      >
        <h2 className="font-mono text-xs tracking-wide uppercase">
          {fr ? "Certifications Salesforce" : "Salesforce certifications"}
        </h2>
        {["Platform Developer I", "Agentforce Specialist"].map((label) => (
          <span
            className="flex items-center gap-2 text-sm font-bold"
            key={label}
          >
            <span
              aria-hidden
              className="accent grid size-6 place-items-center rounded-full bg-[var(--bg-subtle)]"
            >
              ✓
            </span>
            {label}
          </span>
        ))}
      </section>
      <section id="projects" className="block-section">
        <h2>{fr ? "Projets à la une" : "Featured projects"}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featuredProjects.map((p) => (
            <article key={p.id} className="panel flex flex-col p-4">
              <ProjectMedia
                title={p.title}
                imageUrl={p.imageUrl}
                videoUrl={p.demoVideoUrl}
                lang={lang}
              />
              <h3 className="mt-4 text-lg font-extrabold tracking-tight">
                {p.title}
              </h3>
              <p className="muted mt-2 mb-5 text-sm leading-relaxed">
                {p.tagline}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {p.stack.slice(0, 4).map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <Link
                href={"/" + lang + "/projects/" + p.id}
                className="accent mt-4 border-t border-[var(--border-stone)] pt-4 text-sm font-bold"
                aria-label={
                  (fr ? "Étude de cas — " : "Case study — ") + p.title
                }
              >
                {fr ? "Étude de cas" : "Read case study"} →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="block-section">
        <h2>{fr ? "Compétences techniques" : "Technical expertise"}</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {skills.map(([name, items]) => (
            <div
              key={name}
              className="border-l-2 border-[var(--border-stone)] pl-4"
            >
              <dt className="accent font-bold">{name}</dt>
              <dd className="muted mt-1 text-sm leading-relaxed">{items}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ProjectList projects={otherProjects} lang={lang} />
      <section className="block-section">
        <h2>{fr ? "Formation" : "Education"}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {profile.education.map((e) => (
            <div key={e.period}>
              <p className="accent font-mono text-xs">{e.period}</p>
              <h3 className="mt-2 text-sm font-bold">{e.degree}</h3>
              <p className="muted mt-1 text-sm">
                {e.institution.split(" (")[0]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
