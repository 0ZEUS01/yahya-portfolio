import { Navbar } from "@/components/Navbar";
import { ExperienceSection } from "@/components/ExperienceSection";
import { getPortfolioData } from "@/services";

export default function ExperiencePage() {
    const data = getPortfolioData();

    return (
        <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)]">
            <Navbar name={data.profile.name} />
            <main>
                <ExperienceSection
                    experiences={data.experiences}
                    endorsements={data.endorsements}
                />
            </main>
        </div>
    );
}