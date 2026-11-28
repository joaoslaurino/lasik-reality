"use client";

import Link from "@/components/LangLink";
import Image from "next/image";
import { useLang } from "@/contexts/LanguageContext";
import { nav, pages } from "@/data/pages";

const t = {
  en: {
    copyright: "© {year} LASIK Reality",
    disclaimer: "This site shares personal experience and research. It is not medical advice.",
    site: "Site",
  },
  pt: {
    copyright: "© {year} LASIK Reality",
    disclaimer: "Este site compartilha experiência pessoal e pesquisa. Não é aconselhamento médico.",
    site: "Site",
  },
};

export default function Footer() {
  const { lang } = useLang();
  const copyright = t[lang].copyright.replace("{year}", String(new Date().getFullYear()));

  const groups = nav.filter((i) => i.type === "group");
  const directLinks = nav.flatMap((i) => (i.type === "link" ? [i.page] : []));

  return (
    <footer className="w-full bg-brand dark:bg-[#0e1828] border-t border-brand-dark dark:border-line mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-8">
        <div className="grid grid-cols-2 sm:grid-cols-[auto_repeat(4,1fr)] gap-8">
          <Link href="/" className="col-span-2 sm:col-span-1">
            <Image src="/logo-white.png" alt="LASIK Reality" width={88} height={70} />
          </Link>
          {groups.map((g) => (
            <nav key={g.id} aria-label={g.label[lang]}>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">{g.label[lang]}</p>
              <ul className="space-y-2">
                {g.pages.map((key) => (
                  <li key={key}>
                    <Link href={pages[key].href} className="text-sm text-blue-100 hover:text-white transition-colors">
                      {pages[key].title[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label={t[lang].site}>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">{t[lang].site}</p>
            <ul className="space-y-2">
              {["home" as const, ...directLinks].map((key) => (
                <li key={key}>
                  <Link href={pages[key].href} className="text-sm text-blue-100 hover:text-white transition-colors">
                    {pages[key].title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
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
