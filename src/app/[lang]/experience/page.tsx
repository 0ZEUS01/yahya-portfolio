import { getLocale, type LocaleProps } from "@/locale";
import { Navbar } from "@/components/Navbar";
import { ExperienceSection } from "@/components/ExperienceSection";
import { getPortfolioData } from "@/services";

export default async function ExperiencePage({ params }: LocaleProps) {
  const lang = await getLocale(params);
  const data = getPortfolioData(lang);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <Navbar lang={lang} name={data.profile.name} />
      <main>
        <ExperienceSection
          lang={lang}
          experiences={data.experiences}
          endorsements={data.endorsements}
        />
      </main>
    </div>
  );
}
