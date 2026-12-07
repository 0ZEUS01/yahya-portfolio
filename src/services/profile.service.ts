import type { EducationItem, Profile, SocialLink } from "@/models";
import { parseMarkdownContent } from "./markdown.service";
import { requireNonEmptyString, sanitizeUrl } from "./validation.service";

export function getProfile(): Profile {
  const { data, content } = parseMarkdownContent("profile.md");

  const education: EducationItem[] = Array.isArray(data.education)
    ? data.education.map((entry: Record<string, unknown>) => ({
        degree: String(entry.degree ?? ""),
        institution: String(entry.institution ?? ""),
        period: String(entry.period ?? ""),
        notes: entry.notes ? String(entry.notes) : undefined,
      }))
    : [];

  const socials: SocialLink[] = Array.isArray(data.socials)
    ? data.socials.map((item: Record<string, unknown>) => ({
        label: String(item.label ?? ""),
        url: sanitizeUrl(item.url, "#"),
      }))
    : [];

  return {
    name: requireNonEmptyString(data.name, "profile.name"),
    headline: requireNonEmptyString(data.headline, "profile.headline"),
    photoUrl: sanitizeUrl(data.photoUrl, "/images/photo.png"),
    location: String(data.location ?? ""),
    availability: String(data.availability ?? ""),
    summary: content.trim(),
    education,
    highlights: Array.isArray(data.highlights)
      ? data.highlights.map(String)
      : [],
    socials,
  };
}