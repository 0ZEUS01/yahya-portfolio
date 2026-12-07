export interface SocialLink {
  label: string;
  url: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  availability: string;
  summary: string;
  highlights: string[];
  socials: SocialLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  stack: string[];
  endorsementId?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  featured: boolean;
  demoVideoUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
}

export interface EndorsementItem {
  id: string;
  author: string;
  role: string;
  company: string;
  relationship: string;
  quote: string;
  date: string;
}

export interface PortfolioData {
  profile: ProfileData;
  experiences: ExperienceItem[];
  featuredProjects: ProjectItem[];
  otherProjects: ProjectItem[];
  endorsements: EndorsementItem[];
}