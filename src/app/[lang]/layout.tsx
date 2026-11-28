import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FontTester from "@/components/FontTester";
import { preferencesScript } from "@/lib/preferences";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { hasLanguage, languages } from "@/i18n";
import { pages } from "@/data/pages";
import { siteName, siteUrl } from "@/lib/site";
import BackToTop from "@/components/BackToTop";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLanguage(lang)) return {};
  const home = pages.home;
  return {
    metadataBase: new URL(siteUrl),
    // Inner pages set their own title (src/lib/metadata.ts): "Complications · LASIK Reality".
    title: { default: siteName, template: `%s · ${siteName}` },
    description: home.description[lang],
    // Tells search engines that /en and /pt are translations of each other.
    alternates: { canonical: `/${lang}`, languages: { en: "/en", "pt-BR": "/pt" } },
    openGraph: {
      siteName,
      title: siteName,
      description: home.description[lang],
      locale: lang === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLanguage(lang)) notFound();

  return (
    // suppressHydrationWarning: preferencesScript adds .dark / data-font-size before React hydrates.
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-page text-ink">
        <LanguageProvider lang={lang}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </LanguageProvider>
        {process.env.NODE_ENV === "development" && <FontTester />}
      </body>
    </html>
  );
}
