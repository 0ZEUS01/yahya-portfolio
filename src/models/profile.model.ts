export interface SocialLink {
  label: string;
  url: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes?: string;
}

export interface Profile {
  name: string;
  headline: string;
  photoUrl: string;
  location: string;
  availability: string;
  summary: string;
  education: EducationItem[];
  highlights: string[];
  socials: SocialLink[];
}