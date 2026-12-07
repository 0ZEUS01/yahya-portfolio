import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  EndorsementItem,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
} from "@/models/portfolio";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readMarkdownFile(filename: string): matter.GrayMatterFile<string> {
  const fullPath = path.join(CONTENT_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required content file: content/${filename}`);
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  return matter(raw);
}

export function getProfileData(): ProfileData {
  const { data, content } = readMarkdownFile("profile.md");
  return {
    name: String(data.name ?? "Yahya Zini"),
    headline: String(data.headline ?? "Software Engineer"),
    location: String(data.location ?? ""),
    availability: String(data.availability ?? ""),
    summary: content.trim(),
    highlights: Array.isArray(data.highlights) ? data.highlights.map(String) : [],
    socials: Array.isArray(data.socials)
      ? data.socials.map((s: Record<string, unknown>) => ({
          label: String(s.label ?? ""),
          url: String(s.url ?? "#"),
        }))
      : [],
  };
}

export function getExperienceData(): ExperienceItem[] {
  const { data } = readMarkdownFile("experience.md");
  const items = Array.isArray(data.items) ? data.items : [];
  return items.map((item: Record<string, unknown>, idx: number) => ({
    id: String(item.id ?? `exp-${idx}`),
    role: String(item.role ?? ""),
    company: String(item.company ?? ""),
    location: String(item.location ?? ""),
    period: String(item.period ?? ""),
    summary: String(item.summary ?? ""),
    achievements: Array.isArray(item.achievements) ? item.achievements.map(String) : [],
    stack: Array.isArray(item.stack) ? item.stack.map(String) : [],
  }));
}

export function getProjectsData(): {
  featuredProjects: ProjectItem[];
  otherProjects: ProjectItem[];
} {
  const { data } = readMarkdownFile("projects.md");
  const items = Array.isArray(data.items) ? data.items : [];
  const normalized: ProjectItem[] = items.map(
    (item: Record<string, unknown>, idx: number) => ({
      id: String(item.id ?? `proj-${idx}`),
      title: String(item.title ?? ""),
      tagline: String(item.tagline ?? ""),
      featured: Boolean(item.featured),
      demoVideoUrl: item.demoVideoUrl ? String(item.demoVideoUrl) : undefined,
      repoUrl: item.repoUrl ? String(item.repoUrl) : undefined,
      liveUrl: item.liveUrl ? String(item.liveUrl) : undefined,
      problem: String(item.problem ?? ""),
      solution: String(item.solution ?? ""),
      impact: String(item.impact ?? ""),
      stack: Array.isArray(item.stack) ? item.stack.map(String) : [],
    })
  );

  return {
    featuredProjects: normalized.filter((p) => p.featured).slice(0, 3),
    otherProjects: normalized.filter((p) => !p.featured),
  };
}

export function getEndorsementsData(): EndorsementItem[] {
  const { data } = readMarkdownFile("endorsements.md");
  const items = Array.isArray(data.items) ? data.items : [];
  return items.map((item: Record<string, unknown>, idx: number) => ({
    id: String(item.id ?? `endorsement-${idx}`),
    author: String(item.author ?? ""),
    role: String(item.role ?? ""),
    company: String(item.company ?? ""),
    relationship: String(item.relationship ?? ""),
    quote: String(item.quote ?? ""),
    date: String(item.date ?? ""),
  }));
}

export function getPortfolioData(): PortfolioData {
  const { featuredProjects, otherProjects } = getProjectsData();
  return {
    profile: getProfileData(),
    experiences: getExperienceData(),
    featuredProjects,
    otherProjects,
    endorsements: getEndorsementsData(),
  };
}