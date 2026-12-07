export type { SocialLink, EducationItem, Profile } from "./profile.model";
export type { Experience } from "./experience.model";
export type { Project, CategorizedProjects } from "./project.model";
export type { Endorsement } from "./endorsement.model";

import type { Profile } from "./profile.model";
import type { Experience } from "./experience.model";
import type { Project } from "./project.model";
import type { Endorsement } from "./endorsement.model";

export interface PortfolioData {
  profile: Profile;
  experiences: Experience[];
  featuredProjects: Project[];
  otherProjects: Project[];
  endorsements: Endorsement[];
}