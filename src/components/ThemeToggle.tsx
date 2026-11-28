"use client";

import { useLang } from "@/contexts/LanguageContext";

/**
 * Light/dark toggle. The initial theme is applied before paint by themeScript (layout.tsx),
 * so this component holds no state: the icon shown is switched purely with the `dark:` CSS variant.
 */
export default function ThemeToggle() {
  const { lang } = useLang();

  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  const label = lang === "pt" ? "Alternar modo escuro" : "Toggle dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="p-2 rounded-md text-blue-100 hover:text-white hover:bg-white/10 transition-colors"
    >
      {/* Moon — shown in light mode */}
      <svg className="w-5 h-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
      </svg>
      {/* Sun — shown in dark mode */}
      <svg className="w-5 h-5 hidden dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

/** Runs before paint: saved choice, otherwise the OS preference. */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;
