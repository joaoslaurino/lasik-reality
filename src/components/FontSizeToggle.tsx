"use client";

import { useLang } from "@/contexts/LanguageContext";

/**
 * Text size control for low-vision readers: cycles normal → large → larger.
 * Scales the root font-size (html[data-font-size] in globals.css); everything sized in rem follows.
 * Stateless: the current size lives on <html>, applied before paint by preferencesScript (src/lib/preferences.ts).
 */
const LEVELS = 3;

const labels = {
  en: { button: "Change text size", sizes: ["normal", "large", "larger"] },
  pt: { button: "Mudar tamanho do texto", sizes: ["normal", "grande", "maior"] },
};

export default function FontSizeToggle() {
  const { lang } = useLang();
  const t = labels[lang];

  const cycle = () => {
    const html = document.documentElement;
    const next = (Number(html.getAttribute("data-font-size") ?? 0) + 1) % LEVELS;
    if (next === 0) html.removeAttribute("data-font-size");
    else html.setAttribute("data-font-size", String(next));
    try {
      localStorage.setItem("font-size", String(next));
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={t.button}
      title={`${t.button} (${t.sizes.join(" → ")})`}
      className="p-2 rounded-md text-blue-100 hover:text-white hover:bg-white/10 transition-colors flex items-end leading-none font-semibold"
    >
      <span aria-hidden="true" className="text-[11px]">A</span>
      <span aria-hidden="true" className="text-[17px]">A</span>
    </button>
  );
}
