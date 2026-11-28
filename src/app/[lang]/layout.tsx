import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FontTester from "@/components/FontTester";
import { themeScript } from "@/components/ThemeToggle";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { hasLanguage, languages } from "@/i18n";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

const meta = {
  en: {
    title: "LASIK Reality",
    description:
      "A personal account of LASIK surgery complications. What surgeons don't always tell you before you go under the laser.",
  },
  pt: {
    title: "LASIK Reality",
    description:
      "Um relato pessoal sobre as complicações da cirurgia LASIK. O que os cirurgiões nem sempre te contam antes de você ir para o laser.",
  },
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLanguage(lang)) return {};
  return {
    title: meta[lang].title,
    description: meta[lang].description,
    // Tells search engines that /en and /pt are translations of each other.
    alternates: { languages: { en: "/en", "pt-BR": "/pt" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLanguage(lang)) notFound();

  return (
    // suppressHydrationWarning: themeScript adds the .dark class before React hydrates.
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-page text-ink">
        <LanguageProvider lang={lang}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
        {process.env.NODE_ENV === "development" && <FontTester />}
      </body>
    </html>
  );
}
