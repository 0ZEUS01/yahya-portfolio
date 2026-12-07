import type { Experience } from "@/models";
import { parseMarkdownContent } from "./markdown.service";

export function getExperiences(): Experience[] {
  const { data } = parseMarkdownContent("experience.md");
  const rawItems = Array.isArray(data.items) ? data.items : [];

  return rawItems.map((item: Record<string, unknown>, index: number) => ({
    id: String(item.id ?? `experience-${index}`),
    role: String(item.role ?? ""),
    company: String(item.company ?? ""),
    location: String(item.location ?? ""),
    period: String(item.period ?? ""),
    summary: String(item.summary ?? ""),
    achievements: Array.isArray(item.achievements)
      ? item.achievements.map(String)
      : [],
    stack: Array.isArray(item.stack) ? item.stack.map(String) : [],
    endorsementId: item.endorsementId ? String(item.endorsementId) : undefined,
  }));
}