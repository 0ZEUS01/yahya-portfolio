import { getLocale, type LocaleProps } from "@/locale";
import { HomeSection } from "@/components/HomeSection";
import { getPortfolioData } from "@/services";
import { metadataFor, origin } from "@/services/seo";
export async function generateMetadata({ params }: LocaleProps) {
  const lang = await getLocale(params);
  const { profile } = getPortfolioData(lang);
  return metadataFor(
    lang,
    "",
    profile.name + " — " + profile.headline,
    lang === "fr"
      ? "Découvrez mes projets web, e-commerce, CRM et IA, mes certifications et ma formation."
      : "Explore my web, e-commerce, CRM and local AI projects, certifications and education.",
  );
}
export default async function Home({ params }: LocaleProps) {
  const lang = await getLocale(params);
  const data = getPortfolioData(lang);
  const p = data.profile;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: origin + "/" + lang,
    image: new URL(p.photoUrl, origin).href,
    jobTitle: p.headline,
    sameAs: p.socials
      .filter((s) => s.url.startsWith("https:"))
      .map((s) => s.url),
  };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <HomeSection lang={lang} data={data} />
    </main>
  );
}
