import french from "../../content/fr.json";
import type { Locale } from "@/locale";
import type { PortfolioData } from "@/models";
import { getProfile } from "./profile.service";
import { getExperiences } from "./experience.service";
import { getCategorizedProjects } from "./project.service";
import { getEndorsements } from "./endorsement.service";

export { getProfile } from "./profile.service";
export { getExperiences } from "./experience.service";
export { getCategorizedProjects } from "./project.service";
export { getEndorsements } from "./endorsement.service";

export function getPortfolioData(lang: Locale = "en"): PortfolioData {
  const { featuredProjects, otherProjects } = getCategorizedProjects(lang);

  const data = {
    profile: getProfile(),
    experiences: getExperiences(),
    featuredProjects,
    otherProjects,
    endorsements: getEndorsements(),
  };
  if (lang === "en") return data;

  return {
    ...data,
    profile: { ...data.profile, ...french.profile },
    featuredProjects: translateById(featuredProjects, french.projects),
    otherProjects: translateById(otherProjects, french.projects),
    experiences: translateById(data.experiences, french.experiences),
  };
}

function translateById<T extends { id: string }>(
  items: T[],
  translations: Record<string, Partial<T>>
): T[] {
  return items.map((item) => ({ ...item, ...translations[item.id] }));
}
