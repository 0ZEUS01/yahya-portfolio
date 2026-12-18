import { notFound } from "next/navigation";
import Link from "next/link";
import { getLocale } from "@/locale";
import { getCategorizedProjects, getPortfolioData } from "@/services";
import { metadataFor } from "@/services/seo";
import { ProjectMedia } from "@/components/ProjectMedia";

type Props = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() {
  return getCategorizedProjects().featuredProjects.map((p) => ({ slug: p.id }));
}
async function study(params: Props["params"]) {
  const lang = await getLocale(params);
  const { slug } = await params;
  const projects = getPortfolioData(lang).featuredProjects;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();
  return { lang, project, projects };
}
export async function generateMetadata({ params }: Props) {
  const { lang, project: p } = await study(params);
  return metadataFor(
    lang,
    "/projects/" + p.id,
    p.title + " — Yahya Zini",
    p.tagline,
  );
}
export default async function CaseStudy({ params }: Props) {
  const { lang, project: p, projects } = await study(params);
  const fr = lang === "fr";
  const details: Record<
    string,
    { steps: string[]; role: string; challenge: string }
  > = {
    "arkx-insurance": {
      steps: fr
        ? ["Contrat", "Sinistre", "Rapport d’expertise", "Validation"]
        : ["Contract", "Claim", "Expert report", "Approval"],
      role: fr
        ? "Dans notre équipe, j’ai travaillé sur le formulaire Lightning Web Components de l’expert. Il sert à consigner les observations de la visite et à joindre des photos ou des PDF au rapport."
        : "My part of this team project was the Lightning Web Components form for field experts. It captures inspection findings and lets the expert attach photos or PDFs to the report.",
      challenge: fr
        ? "Un assuré peut posséder plusieurs biens. La déclaration est liée au contrat, qui identifie le compte client. L’agent peut ainsi retrouver le bon dossier sans ressaisir les coordonnées du client."
        : "One customer can insure several properties. The claim references a contract, which identifies the account, so agents can find the right record without re-entering customer details.",
    },
    "local-ai-lab": {
      steps: fr
        ? ["Conversation", "Modèle Ollama", "Relecture", "Tests Docker"]
        : ["Chat", "Ollama model", "Review", "Docker tests"],
      role: fr
        ? "J’ai développé le parcours qui permet de choisir un modèle, de reprendre une conversation et d’examiner les changements proposés avant de lancer les tests."
        : "I built the workflow for selecting a model, resuming a conversation and reviewing proposed changes before running tests.",
      challenge: fr
        ? "Certains modèles renvoyaient une description JSON au lieu d’un appel d’outil. J’ai testé séparément la recherche en contexte long et les appels d’outils. Le résultat ci-dessous correspond à une seule mesure de recherche."
        : "Some models returned JSON descriptions instead of issuing tool calls. I tested tool use separately from long-context retrieval. The result below is one retrieval run, not a general accuracy score.",
    },
    "cid-doc-platform": {
      steps: ["Angular", "Spring Boot", "PostgreSQL"],
      role: fr
        ? "J’ai développé la gestion des dossiers, les autorisations par rôle et la consultation des documents dans le navigateur. J’ai aussi optimisé les requêtes SQL."
        : "I built folder management, role-based permissions and browser previews. I also optimized SQL queries behind the application.",
      challenge: fr
        ? "Plus de 200 utilisateurs devaient partager leurs documents sur le réseau interne de CID. Les droits de consultation devaient rester cohérents lors de la navigation et de la prévisualisation."
        : "More than 200 users needed to share documents on CID’s internal network. Browsing folders and previewing files had to respect the same access rules.",
    },
  };
  const detail = details[p.id];
  return (
    <main id="main" className="mx-auto max-w-4xl px-5 py-12">
      <div className="reading-progress" aria-hidden />
      <Link
        className="accent text-sm font-bold"
        href={"/" + lang + "#projects"}
      >
        ← {fr ? "Projets" : "Projects"}
      </Link>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {p.title}
      </h1>
      <p className="muted mt-4 text-lg">{p.tagline}</p>
      <div className="my-6 flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      <ProjectMedia
        lang={lang}
        title={p.title}
        imageUrl={p.imageUrl}
        videoUrl={p.demoVideoUrl}
        gallery={p.gallery}
      />
      <div className="mx-auto max-w-2xl">
        <section className="block-section">
          <h2>{fr ? "Le besoin" : "The problem"}</h2>
          <p className="muted mt-3 leading-7">{p.problem}</p>
        </section>
        {detail && (
          <section className="block-section">
            <h2>{fr ? "Ma contribution" : "My contribution"}</h2>
            <p className="muted mt-3 leading-7">{detail.role}</p>
            <ol className="my-6 flex flex-wrap items-center gap-2">
              {detail.steps.map((s, i) => (
                <li
                  className="flex items-center gap-2 text-sm font-bold"
                  key={s}
                >
                  {i > 0 && <span aria-hidden>→</span>}
                  <span className="panel p-3">{s}</span>
                </li>
              ))}
            </ol>
            <p className="muted leading-7">{detail.challenge}</p>
          </section>
        )}
        <section className="block-section">
          <h2>{fr ? "La solution" : "The solution"}</h2>
          <p className="muted mt-3 leading-7">{p.solution}</p>
        </section>
        <section className="panel mt-9 p-6">
          <h2 className="accent text-lg font-bold">
            {fr ? "Résultat" : "Outcome"}
          </h2>
          <p className="mt-2 leading-7">{p.impact}</p>
        </section>
        {p.repoUrl && (
          <a className="btn mt-5" href={p.repoUrl}>
            GitHub ↗
          </a>
        )}
        <nav className="mt-12 flex flex-wrap justify-between gap-4 text-sm font-bold">
          {projects
            .filter((q) => q.id !== p.id)
            .map((q) => (
              <Link key={q.id} href={"/" + lang + "/projects/" + q.id}>
                {q.title} →
              </Link>
            ))}
        </nav>
      </div>
    </main>
  );
}
