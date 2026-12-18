export interface Project {
  id: string;
  title: string;
  tagline: string;
  featured: boolean;
  demoVideoUrl?: string;
  imageUrl?: string;
  gallery?: string[];
  repoUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
}

export interface CategorizedProjects {
  featuredProjects: Project[];
  otherProjects: Project[];
}