import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/locale";
export function getCV(lang: Locale) {
  const path = "/cv/Yahya-Zini-" + lang + ".pdf";
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}
