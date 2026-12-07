import type { Endorsement } from "@/models";
import { parseMarkdownContent } from "./markdown.service";
import { sanitizeUrl } from "./validation.service";

export function getEndorsements(): Endorsement[] {
  const { data } = parseMarkdownContent("endorsements.md");
  const rawItems = Array.isArray(data.items) ? data.items : [];

  return rawItems.map((item: Record<string, unknown>, index: number) => ({
    id: String(item.id ?? `endorsement-${index}`),
    author: String(item.author ?? ""),
    role: String(item.role ?? ""),
    company: String(item.company ?? ""),
    relationship: String(item.relationship ?? ""),
    quote: String(item.quote ?? ""),
    date: String(item.date ?? ""),
    photoUrl: item.photoUrl ? sanitizeUrl(item.photoUrl) : undefined,
  }));
}