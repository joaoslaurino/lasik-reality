import type { Metadata } from "next";
import { pages, type PageKey } from "@/data/pages";
import { hasLanguage, localizePath } from "@/i18n";

/**
 * Builds generateMetadata() for a page from the registry in src/data/pages.ts.
 * Pages are client components, so each route has a tiny layout.tsx that exports this:
 *   export const generateMetadata = metadataFor("complications");
 */
export function metadataFor(key: PageKey) {
  return async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLanguage(lang)) return {};
    const page = pages[key];
    return {
      title: page.title[lang],
      description: page.description[lang],
      alternates: {
        canonical: localizePath(lang, page.href),
        languages: { en: localizePath("en", page.href), "pt-BR": localizePath("pt", page.href) },
      },
      openGraph: {
        title: page.title[lang],
        description: page.description[lang],
        locale: lang === "pt" ? "pt_BR" : "en_US",
      },
    };
  };
}

/** Pass-through layout used by routes that only need to export metadata. */
export function PassThrough({ children }: { children: React.ReactNode }) {
  return children;
}
