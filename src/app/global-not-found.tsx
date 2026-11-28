import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fontVariables } from "./fonts";
import { preferencesScript } from "@/lib/preferences";
import { pages, type PageKey } from "@/data/pages";
import { languages, localizePath, type Language } from "@/i18n";
import "./globals.css";

/**
 * Site-wide 404 for unmatched URLs (enabled by experimental.globalNotFound in next.config.ts).
 * Needed because the root layout lives under the dynamic [lang] segment, so a regular
 * not-found.tsx can't be composed with it. This page renders its own <html>, so it brings its
 * own styles, fonts and preference script.
 *
 * It has no route params, so the language is read from the URL by a tiny inline script that
 * sets html[data-lang]; CSS then shows the matching text (both are rendered).
 */
export const metadata: Metadata = {
  title: "404 · LASIK Reality",
  robots: { index: false },
};

const langScript = `(function(){var l=location.pathname.split('/')[1];document.documentElement.setAttribute('data-lang',l==='en'?'en':'pt');})();`;

const text: Record<Language, { title: string; body: string; home: string }> = {
  pt: {
    title: "Página não encontrada",
    body: "A página que você procura não existe ou mudou de endereço. Estes links podem ajudar:",
    home: "Ir para a página inicial",
  },
  en: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved. These may help:",
    home: "Go to the homepage",
  },
};

const suggestions: PageKey[] = ["complications", "my-story", "faq", "contact"];

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript + langScript }} />
        <style>{`html[data-lang="en"] .nf-pt, html[data-lang="pt"] .nf-en { display: none; }`}</style>
      </head>
      <body className="min-h-full flex flex-col bg-page text-ink">
        <header className="w-full bg-brand dark:bg-[#0e1828] border-b border-brand-dark dark:border-line">
          <div className="px-6 py-2">
            <Link href="/" className="inline-flex items-center gap-3 py-1">
              <Image src="/logo-eye.png" alt="LASIK Reality" width={62} height={40} />
              <span className="font-heading text-xl font-semibold text-white tracking-tight">LASIK Reality</span>
            </Link>
          </div>
        </header>

        <main className="flex-1">
          {languages.map((lang) => (
            <section key={lang} lang={lang} className={`nf-${lang} max-w-2xl mx-auto px-6 py-24 text-center`}>
              <p className="font-heading text-8xl font-bold text-brand-ink/25 mb-2">404</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-ink mb-4">{text[lang].title}</h1>
              <p className="text-lg text-muted mb-8">{text[lang].body}</p>
              <ul className="flex flex-wrap justify-center gap-2 mb-10">
                {suggestions.map((key) => (
                  <li key={key}>
                    <Link
                      href={localizePath(lang, pages[key].href)}
                      className="inline-block text-sm font-medium px-4 py-2 rounded-full border border-brand-ink/30 text-brand-ink hover:bg-brand hover:text-white hover:border-brand transition-colors"
                    >
                      {pages[key].title[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={localizePath(lang, "/")}
                className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
              >
                {text[lang].home}
              </Link>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
