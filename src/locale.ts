import { notFound } from "next/navigation";

export type Locale = "en" | "fr";
export type LocaleProps = { params: Promise<{ lang: string }> };

export async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (lang !== "en" && lang !== "fr") notFound();
  return lang;
}
