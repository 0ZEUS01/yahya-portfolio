import { getLocale, type LocaleProps } from "@/locale";
import { Navbar } from "@/components/Navbar";
import { HomeSection } from "@/components/HomeSection";
import { getPortfolioData } from "@/services";

export default async function HomePage({ params }: LocaleProps) {
  const lang = await getLocale(params);
  const data = getPortfolioData(lang);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <Navbar lang={lang} name={data.profile.name} />
      <main>
        <HomeSection
          lang={lang}
          profile={data.profile}
          featuredProjects={data.featuredProjects}
          otherProjects={data.otherProjects}
        />
      </main>
    </div>
  );
}
