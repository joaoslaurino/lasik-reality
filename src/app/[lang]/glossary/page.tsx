"use client";

import { useLang } from "@/contexts/LanguageContext";
import { glossary } from "@/data/glossary";
import { PageHeader, Section } from "@/components/PageParts";

const content = {
  en: {
    title: "Glossary",
    intro: "Plain-language explanations of the medical terms used on this site.",
  },
  pt: {
    title: "Glossário",
    intro: "Explicações em linguagem simples dos termos médicos usados neste site.",
  },
};

export default function Glossary() {
  const { lang } = useLang();
  const t = content[lang];

  // Sort by the term in the current language, then group by first letter.
  const entries = Object.entries(glossary).sort(([, a], [, b]) =>
    a.term[lang].localeCompare(b.term[lang], lang)
  );
  const groups = new Map<string, typeof entries>();
  for (const entry of entries) {
    const letter = entry[1].term[lang][0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), entry]);
  }

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <nav className="flex flex-wrap gap-2 mb-10" aria-label={t.title}>
          {[...groups.keys()].map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="w-9 h-9 rounded-lg border border-line text-brand-ink font-semibold flex items-center justify-center hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              {letter}
            </a>
          ))}
        </nav>

        <div className="space-y-12">
          {[...groups.entries()].map(([letter, items]) => (
            <div key={letter} id={`letter-${letter}`} className="scroll-mt-24">
              <h2 className="text-3xl font-bold text-brand-ink mb-4">{letter}</h2>
              <dl className="divide-y divide-line border-y border-line">
                {items.map(([id, entry]) => (
                  <div key={id} id={id} className="py-5 scroll-mt-24 target:bg-brand-ink/5 rounded-lg">
                    <dt className="font-heading text-xl font-semibold text-ink mb-1">{entry.term[lang]}</dt>
                    <dd className="text-muted leading-relaxed">{entry.definition[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
