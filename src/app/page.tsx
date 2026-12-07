import { Navbar } from "@/components/Navbar";
import { HomeSection } from "@/components/HomeSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { getPortfolioData } from "@/services";

export default function HomePage() {
  const data = getPortfolioData();

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <Navbar name={data.profile.name} />
      <main>
        <HomeSection
          profile={data.profile}
          featuredProjects={data.featuredProjects}
          otherProjects={data.otherProjects}
        />
        <ExperienceSection
          experiences={data.experiences}
          endorsements={data.endorsements}
        />
      </main>
    </div>
  );
}