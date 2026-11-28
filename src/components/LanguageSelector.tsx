"use client";

import { useLang } from "@/contexts/LanguageContext";

const options = [
  { lang: "en", flag: "🇺🇸", label: "EN" },
  { lang: "pt", flag: "🇧🇷", label: "PT" },
] as const;

export default function LanguageSelector() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center gap-1">
      {options.map((opt) => (
        <button
          key={opt.lang}
          onClick={() => setLang(opt.lang)}
          title={opt.lang === "en" ? "English" : "Português (Brasil)"}
          className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${
            lang === opt.lang
              ? "bg-white/25 text-white"
              : "text-blue-200 hover:text-white hover:bg-white/10"
          }`}
        >
          <span className="hidden sm:inline text-xl leading-none">{opt.flag}</span>
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
