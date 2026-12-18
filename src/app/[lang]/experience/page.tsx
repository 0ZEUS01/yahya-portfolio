import { getLocale, type LocaleProps } from "@/locale";
import { ExperienceSection } from "@/components/ExperienceSection";
import { getPortfolioData } from "@/services";
import { metadataFor } from "@/services/seo";
export async function generateMetadata({ params }: LocaleProps) {
  const lang = await getLocale(params);
  return metadataFor(
    lang,
    "/experience",
    lang === "fr"
      ? "Expérience professionnelle — Yahya Zini"
      : "Work experience — Yahya Zini",
    lang === "fr"
      ? "Mon parcours en développement logiciel, intégration d’API et e-commerce."
      : "My work in software engineering, API integration and e-commerce.",
  );
}
export default async function Experience({ params }: LocaleProps) {
  const lang = await getLocale(params);
  const data = getPortfolioData(lang);
  return (
    <main id="main">
      <ExperienceSection
        shopify={data.otherProjects.find((p) => p.id === "shopify-storefront")}
        lang={lang}
        experiences={data.experiences}
        endorsements={data.endorsements}
      />
    </main>
  );
}
