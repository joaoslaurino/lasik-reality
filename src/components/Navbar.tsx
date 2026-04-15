"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

const links = {
  en: [
    { href: "/", label: "Home" },
    { href: "/my-story", label: "My Story" },
    { href: "/complications", label: "Complications" },
    { href: "/treatments", label: "Treatments" },
    { href: "/images", label: "Images" },
    { href: "/contact", label: "Contact" },
  ],
  pt: [
    { href: "/", label: "Início" },
    { href: "/my-story", label: "Minha História" },
    { href: "/complications", label: "Complicações" },
    { href: "/treatments", label: "Tratamentos" },
    { href: "/images", label: "Imagens" },
    { href: "/contact", label: "Contato" },
  ],
};

export default function Navbar() {
  const { lang } = useLang();

  return (
    <header className="w-full bg-[#1a3a5c] border-b border-[#14304d]">
      <nav className="w-full px-6 py-2 grid grid-cols-3 items-center">
        {/* Left — logo */}
        <div className="flex items-center justify-center">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="LASIK Reality"
              width={81}
              height={54}
            />
          </Link>
        </div>

        {/* Center — nav links */}
        <div className="flex items-center justify-center gap-6">
          {links[lang].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-lg font-semibold text-blue-100 hover:text-white transition-colors whitespace-nowrap"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right — language selector */}
        <div className="flex items-center justify-end">
          <LanguageSelector />
        </div>
      </nav>
    </header>
  );
}
