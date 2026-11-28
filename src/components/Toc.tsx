"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";

/**
 * "On this page" side index for long pages, highlighting the section being read.
 * Shown only on wide screens (xl+), in the empty margin left of the content column.
 */
export default function Toc({ items }: { items: { id: string; label: string }[] }) {
  const { lang } = useLang();
  const [active, setActive] = useState<string | null>(null);
  // Depend on the ids only: callers pass a fresh array on every render.
  const idsKey = items.map((i) => i.id).join("|");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      // A section counts as "being read" when it crosses the upper third of the screen.
      { rootMargin: "-25% 0px -65% 0px" }
    );
    for (const id of idsKey.split("|")) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [idsKey]);

  return (
    <nav
      aria-label={lang === "pt" ? "Nesta página" : "On this page"}
      className="hidden xl:block fixed top-28 w-52 z-30 left-[max(1rem,calc(50%-24rem-14.5rem))]"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-subtle mb-3">
        {lang === "pt" ? "Nesta página" : "On this page"}
      </p>
      <ul className="space-y-1 border-l border-line">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`block -ml-px pl-4 py-1 text-sm border-l-2 transition-colors ${
                active === id
                  ? "border-brand-ink text-brand-ink font-semibold"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
