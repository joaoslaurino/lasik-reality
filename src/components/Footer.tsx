"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/contexts/LanguageContext";

const t = {
  en: { copyright: "© {year} LASIK Reality" },
  pt: { copyright: "© {year} LASIK Reality" },
};

export default function Footer() {
  const { lang } = useLang();
  const copyright = t[lang].copyright.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="w-full bg-[#1a3a5c] border-t border-[#14304d] mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/">
          <Image src="/logo.png" alt="LASIK Reality" width={81} height={54} />
        </Link>
        <p className="text-xs text-blue-400">{copyright}</p>
      </div>
    </footer>
  );
}
