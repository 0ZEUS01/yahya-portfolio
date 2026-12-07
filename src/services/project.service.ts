import type { CategorizedProjects, Project } from "@/models";
import { parseMarkdownContent } from "./markdown.service";

export function getCategorizedProjects(): CategorizedProjects {
  const { data } = parseMarkdownContent("projects.md");
  const rawItems = Array.isArray(data.items) ? data.items : [];

  const normalized: Project[] = rawItems.map(
    (item: Record<string, unknown>, index: number) => ({
      id: String(item.id ?? `project-${index}`),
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