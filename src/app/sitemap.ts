import type { MetadataRoute } from "next";
import { origin } from "@/services/seo";
import { getCategorizedProjects } from "@/services";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/experience",
    ...getCategorizedProjects().featuredProjects.map(
      (p) => "/projects/" + p.id,
    ),
  ];
  return paths.flatMap((path) =>
    ["en", "fr"].map((lang) => ({
      url: origin + "/" + lang + path,
      alternates: {
        languages: { en: origin + "/en" + path, fr: origin + "/fr" + path },
      },
    })),
  );
}
