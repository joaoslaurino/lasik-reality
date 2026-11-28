"use client";

import Link from "@/components/LangLink";
import Image from "next/image";
import { useLang } from "@/contexts/LanguageContext";
import { links } from "./Navbar";

const t = {
  en: {
    copyright: "© {year} LASIK Reality",
    disclaimer: "This site shares personal experience and research. It is not medical advice.",
  },
  pt: {
    copyright: "© {year} LASIK Reality",
    disclaimer: "Este site compartilha experiência pessoal e pesquisa. Não é aconselhamento médico.",
  },
};

export default function Footer() {
  const { lang } = useLang();
  const copyright = t[lang].copyright.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="w-full bg-brand dark:bg-[#0e1828] border-t border-brand-dark dark:border-line mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="/">
            <Image src="/logo-white.png" alt="LASIK Reality" width={88} height={70} />
          </Link>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {[...links[lang], { href: "/glossary", label: lang === "pt" ? "Glossário" : "Glossary" }].map(({ href, label }) => (
              <Link key={href} href={href} className="text-sm text-blue-200 hover:text-white transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <p className="text-xs text-blue-300">{t[lang].disclaimer}</p>
          <p className="text-xs text-blue-400">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
