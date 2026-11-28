"use client";

import { createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LANG_COOKIE, localizePath, stripLanguage, type Language } from "@/i18n";

export type { Language };

interface LanguageContextValue {
  lang: Language;
  /** Switches language by navigating to the same page under the other prefix. */
  setLang: (l: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

/** The language comes from the URL (/en/… or /pt/…), passed down by app/[lang]/layout.tsx. */
export function LanguageProvider({ lang, children }: { lang: Language; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const setLang = (l: Language) => {
    if (l === lang) return;
    // Remember the explicit choice for one year (used by src/proxy.ts on un-prefixed URLs).
    document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    router.push(localizePath(l, stripLanguage(pathname)) + window.location.hash);
  };

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
