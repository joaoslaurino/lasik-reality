import type { MetadataRoute } from "next";
import { pages } from "@/data/pages";
import { stories } from "@/data/stories";
import { languages, localizePath } from "@/i18n";
import { siteUrl } from "@/lib/site";

/** /sitemap.xml — every page in both languages, linked to each other as translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(pages).map((p) => p.href), ...stories.map((s) => `/stories/${s.slug}`)];

  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: siteUrl + localizePath(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: {
          en: siteUrl + localizePath("en", path),
          "pt-BR": siteUrl + localizePath("pt", path),
        },
      },
    }))
  );
}
