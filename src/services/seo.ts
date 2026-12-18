import type { Metadata } from "next";
import type { Locale } from "@/locale";

const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const origin = new URL(
  configured?.startsWith("https://")
    ? configured
    : "https://yahya-portfolio-mu.vercel.app",
).origin;

export function metadataFor(
  lang: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = origin + "/" + lang + path;
  const image = {
    url: origin + "/images/yahya-zini-" + lang + ".jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Yahya Zini",
  };
  return {
    title,
    description,
    metadataBase: new URL(origin),
    alternates: {
      canonical: url,
      languages: {
        en: origin + "/en" + path,
        fr: origin + "/fr" + path,
        "x-default": origin + "/en" + path,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Yahya Zini Portfolio",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
