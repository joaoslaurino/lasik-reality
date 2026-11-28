"use client";

import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { glossary } from "@/data/glossary";

const seeAll = { en: "Open glossary", pt: "Ver no glossário" };

/**
 * Inline glossary term with an explanation card.
 * Desktop: opens on hover. Touch: opens on tap. Esc / tap outside closes.
 * Only <span>s are rendered so it can sit inside paragraphs.
 */
export function Term({ id, children }: { id: string; children?: ReactNode }) {
  const { lang } = useLang();
  const entry = glossary[id];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tipId = useId();

  // Keep the card inside the viewport: shift sideways, flip below the term if there's no room above.
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!open || !tip) return;
    tip.style.transform = "translateX(-50%)";
    tip.style.top = "";
    tip.style.bottom = "100%";
    const rect = tip.getBoundingClientRect();
    const margin = 12;
    let shift = 0;
    if (rect.left < margin) shift = margin - rect.left;
    else if (rect.right > window.innerWidth - margin) shift = window.innerWidth - margin - rect.right;
    tip.style.transform = `translateX(calc(-50% + ${shift}px))`;
    if (rect.top < 80) {
      tip.style.bottom = "auto";
      tip.style.top = "100%";
    }
  }, [open]);

  // Close on Escape or on a click/tap outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (!entry) {
    if (process.env.NODE_ENV === "development") console.warn(`Glossary term not found: ${id}`);
    return <>{children}</>;
  }

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  return (
    <span
      ref={wrapRef}
      className="relative inline"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancelClose();
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        className="inline p-0 bg-transparent border-0 [font:inherit] text-inherit underline decoration-dotted decoration-2 decoration-brand-ink/50 underline-offset-4 cursor-help hover:decoration-brand-ink"
      >
        {children ?? entry.term[lang]}
      </button>
      {open && (
        <span
          ref={tipRef}
          id={tipId}
          role="tooltip"
          className="absolute z-40 left-1/2 bottom-full my-2 block w-72 max-w-[calc(100vw-2rem)] rounded-xl bg-surface border border-line shadow-xl p-4 text-left text-sm font-normal not-italic normal-case tracking-normal"
          style={{ transform: "translateX(-50%)" }}
        >
          <span className="block font-heading text-base font-semibold text-ink mb-1">{entry.term[lang]}</span>
          <span className="block text-muted leading-relaxed">{entry.definition[lang]}</span>
          <Link
            href={`/glossary#${id}`}
            className="inline-block mt-3 text-xs font-semibold text-brand-ink hover:underline"
          >
            {seeAll[lang]} →
          </Link>
        </span>
      )}
    </span>
  );
}

/** Strips [[id|text]] markup to plain text (for metadata, structured data, etc.). */
export function plainText(text: string, lang: "en" | "pt"): string {
  return text.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id: string, shown?: string) =>
    shown ?? glossary[id]?.term[lang] ?? id
  );
}

/**
 * Renders a content string, turning [[id]] / [[id|shown text]] into glossary <Term>s.
 * Single-bracket placeholders like "[To be written]" are left untouched.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const index = m.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <Term key={index} id={m[1]}>
        {m[2]}
      </Term>
    );
    last = index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}
