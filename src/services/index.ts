import type { PortfolioData } from "@/models";
import { getProfile } from "./profile.service";
import { getExperiences } from "./experience.service";
import { getCategorizedProjects } from "./project.service";
import { getEndorsements } from "./endorsement.service";

export { getProfile } from "./profile.service";
export { getExperiences } from "./experience.service";
export { getCategorizedProjects } from "./project.service";
export { getEndorsements } from "./endorsement.service";

export function getPortfolioData(): PortfolioData {
  const { featuredProjects, otherProjects } = getCategorizedProjects();

  return {
    profile: getProfile(),
    experiences: getExperiences(),
    featuredProjects,
    otherProjects,
    endorsements: getEndorsements(),
  };
}