"use client";

import { useEffect, useState } from "react";
import { fontPairings } from "@/app/fonts";

/**
 * TEMPORARY dev-only widget to compare font pairings live.
 * Rendered only in development (see layout.tsx). Delete once a pairing is chosen.
 */
export default function FontTester() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>("a");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("font-pairing");
      if (saved) {
        document.documentElement.setAttribute("data-font", saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
        setCurrent(saved);
      }
    } catch {}
  }, []);

  const choose = (key: string) => {
    document.documentElement.setAttribute("data-font", key);
    setCurrent(key);
    try {
      localStorage.setItem("font-pairing", key);
    } catch {}
  };

  return (
    <div className="fixed bottom-20 right-4 z-[100] font-sans flex flex-col items-end">
      {open && (
        <div className="mb-2 w-72 rounded-xl bg-white shadow-2xl border border-gray-200 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
            Fontes (título / texto)
          </p>
          <ul className="space-y-1">
            {fontPairings.map((p) => (
              <li key={p.key}>
                <button
                  onClick={() => choose(p.key)}
                  className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                    current === p.key ? "bg-[#1a3a5c] text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {p.key.toUpperCase()} · {p.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="rounded-full bg-amber-500 text-white text-base font-bold w-14 h-14 shadow-xl ring-4 ring-white/70 hover:bg-amber-600"
        title="Testar fontes (só aparece em desenvolvimento)"
      >
        Aa
      </button>
    </div>
  );
}
