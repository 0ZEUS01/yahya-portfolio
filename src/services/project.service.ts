import type { Locale } from "@/locale";
import type { CategorizedProjects, Project } from "@/models";
import { parseMarkdownContent } from "./markdown.service";
import {
  requireNonEmptyString,
  sanitizeEmbedUrl,
  sanitizeUrl,
} from "./validation.service";

export function getCategorizedProjects(
  lang: Locale = "en",
): CategorizedProjects {
  const { data } = parseMarkdownContent("projects.md");
  const rawItems = Array.isArray(data.items) ? data.items : [];

  const normalized: Project[] = rawItems.map(
    (item: Record<string, unknown>, index: number) => {
      const videos = item.demoVideoUrl as
        string | Partial<Record<Locale, string>>;
      const video =
        videos && typeof videos === "object"
          ? (videos[lang] ?? videos.en)
          : videos;
      const sanitizedImage = item.imageUrl
        ? sanitizeUrl(item.imageUrl, "")
        : "";

      return {
        id: String(item.id ?? `project-${index}`),
        title: requireNonEmptyString(item.title, `projects[${index}].title`),
        tagline: String(item.tagline ?? ""),
        featured: Boolean(item.featured),
        demoVideoUrl: sanitizeEmbedUrl(video),
        gallery: Array.isArray(item.gallery)
          ? item.gallery
              .map((url) => sanitizeUrl(url, ""))
              .filter((url) =>
                /^\/(?!\/)|^https:\/\/res\.cloudinary\.com\//.test(url),
              )
          : [],
        imageUrl: sanitizedImage || undefined,
        repoUrl: item.repoUrl ? sanitizeUrl(item.repoUrl) : undefined,
        liveUrl: item.liveUrl ? sanitizeUrl(item.liveUrl) : undefined,
        problem: String(item.problem ?? ""),
        solution: String(item.solution ?? ""),
        impact: String(item.impact ?? ""),
        stack: Array.isArray(item.stack) ? item.stack.map(String) : [],
      };
    },
  );

  return {
    featuredProjects: normalized.filter((p) => p.featured).slice(0, 3),
    otherProjects: normalized.filter((p) => !p.featured),
  };
}
