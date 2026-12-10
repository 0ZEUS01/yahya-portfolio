import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function parseMarkdownContent(
  filename: string
): matter.GrayMatterFile<string> {
  const fullPath = path.join(CONTENT_DIR, filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required Markdown content file: content/${filename}`);
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  return matter(raw);
}