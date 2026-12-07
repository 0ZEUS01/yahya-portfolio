import type { Profile, Project } from "@/models";

interface HomeSectionProps {
  profile: Profile;
  featuredProjects: Project[];
  otherProjects: Project[];
}

export function HomeSection({
  profile,
  featuredProjects,
  otherProjects,
}: HomeSectionProps) {
  return (
    <section id="home" className="mx-auto max-w-5xl px-6 pt-12 pb-16">
      {/* Intro + Portrait + Direct Contact */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          <p className="inline-block rounded-full border border-[var(--border-stone)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--accent-burgundy)]">
            {profile.location} · {profile.availability}
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            {profile.name}
          </h1>

          <p className="text-lg font-semibold text-[var(--accent-burgundy)]">
            {profile.headline}
          </p>

          <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
            {profile.summary}
          </p>

          <ul className="space-y-1.5 pt-1 text-sm text-[var(--ink-primary)]">
            {profile.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-burgundy)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Direct Contact & Social Links */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {profile.socials.map((link, idx) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className={
                  idx === 0
                    ? "rounded-md bg-[var(--accent-burgundy)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-burgundy-hover)]"
                    : "rounded-md border border-[var(--border-stone)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Portrait Card */}
        <div className="md:col-span-4">
          <div className="overflow-hidden rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-2 shadow-xs">
            <img
              src={profile.photoUrl}
              alt={profile.name}
              className="aspect-[4/5] w-full rounded-lg object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Education Strip */}
      <div className="mt-10 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-5">
        <h2 className="text-xs font-bold tracking-wider text-[var(--accent-burgundy)] uppercase">
          Education
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {profile.education.map((edu) => (
            <div
              key={`${edu.institution}-${edu.period}`}
              className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-page)] p-3.5"
            >
              <p className="font-mono text-xs text-[var(--ink-secondary)]">
                {edu.period}
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                {edu.degree}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--accent-burgundy)]">
                {edu.institution}
              </p>
              {edu.notes && (
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {edu.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Top 3 Featured Projects with Short Demo Videos */}
      <div id="projects" className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            Featured Projects
          </h2>
          <span className="font-mono text-xs text-[var(--ink-secondary)]">
            Top 3 · Demo & Impact
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-4"
            >
              <div>
                {project.demoVideoUrl && (
                  <div className="mb-3.5 aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-stone)] bg-[var(--bg-subtle)]">
                    <iframe
                      src={project.demoVideoUrl}
                      title={`${project.title} demo video`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <h3 className="text-base font-bold text-[var(--ink-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--accent-burgundy)]">
                  {project.tagline}
                </p>

                <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <p>
                    <strong className="text-[var(--ink-primary)]">Need:</strong>{" "}
                    {project.problem}
                  </p>
                  <p>
                    <strong className="text-[var(--ink-primary)]">Build:</strong>{" "}
                    {project.solution}
                  </p>
                  <p>
                    <strong className="text-[var(--ink-primary)]">Outcome:</strong>{" "}
                    {project.impact}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--border-stone)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-block text-xs font-semibold text-[var(--accent-burgundy)] hover:underline"
                  >
                    Repository →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Compact List of Other Projects */}
      {otherProjects.length > 0 && (
        <div className="mt-10 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-card)] p-5">
          <h3 className="text-sm font-bold tracking-wide text-[var(--ink-primary)] uppercase">
            Other Projects
          </h3>
          <div className="mt-3 divide-y divide-[var(--border-stone)]">
            {otherProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-[var(--ink-primary)]">
                    {proj.title}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {proj.tagline}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {proj.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}