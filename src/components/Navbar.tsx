"use client";

import { useState } from "react";
import Link from "@/components/LangLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import { stripLanguage } from "@/i18n";

export const links = {
  en: [
    { href: "/", label: "Home" },
    { href: "/my-story", label: "My Story" },
    { href: "/complications", label: "Complications" },
    { href: "/treatments", label: "Treatments" },
    { href: "/images", label: "Images" },
    { href: "/links", label: "Links" },
    { href: "/contact", label: "Contact" },
  ],
  pt: [
    { href: "/", label: "Início" },
    { href: "/my-story", label: "Minha História" },
    { href: "/complications", label: "Complicações" },
    { href: "/treatments", label: "Tratamentos" },
    { href: "/images", label: "Imagens" },
    { href: "/links", label: "Links" },
    { href: "/contact", label: "Contato" },
  ],
};

export default function Navbar() {
  const { lang } = useLang();
  const pathname = stripLanguage(usePathname());
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    `text-lg font-semibold transition-colors whitespace-nowrap ${
      pathname === href ? "text-white" : "text-blue-200 hover:text-white"
    }`;

  return (
    <header className="w-full bg-brand dark:bg-[#0e1828] border-b border-brand-dark dark:border-line sticky top-0 z-50">
      <nav className="w-full px-6 py-2 flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr]">
        {/* Left — logo */}
        <div className="flex items-center xl:justify-center">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 py-1">
            <Image src="/logo-eye.png" alt="" width={62} height={40} priority />
            <span className="font-heading text-xl font-semibold text-white tracking-tight whitespace-nowrap">
              LASIK Reality
            </span>
          </Link>
        </div>

        {/* Center — nav links (desktop) */}
        <div className="hidden xl:flex items-center justify-center gap-6">
          {links[lang].map(({ href, label }) => (
            <Link key={href} href={href} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </div>

        {/* Right — language selector + menu button (mobile) */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="xl:hidden p-2 rounded-md text-blue-100 hover:text-white hover:bg-white/10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden border-t border-[#14304d] px-6 py-4 flex flex-col gap-3">
          {links[lang].map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
