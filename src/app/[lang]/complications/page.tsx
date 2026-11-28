"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { complications } from "@/data/complications";
import { PageHeader, Section, Placeholder, Disclaimer } from "@/components/PageParts";
import { ComplicationIcon } from "@/components/Icons";
import ReadingProgress from "@/components/ReadingProgress";
import Toc from "@/components/Toc";
import ShareButtons from "@/components/ShareButtons";

const content = {
  en: {
    title: "Complications",
    intro: "An overview of the complications that can follow LASIK, what they feel like and how common they are.",
    disclaimer: "This site shares personal experience and research. It is not medical advice — always consult a qualified specialist.",
    onThisPage: "On this page",
    fields: {
      what: "What it is",
      symptoms: "Symptoms",
      frequency: "How common",
      sources: "Sources",
    },
    pending: "[To be written and verified]",
    treatments: "Possible treatments →",
  },
  pt: {
    title: "Complicações",
    intro: "Uma visão geral das complicações que podem surgir após o LASIK, como elas se manifestam e com que frequência ocorrem.",
    disclaimer: "Este site compartilha experiência pessoal e pesquisa. Não é aconselhamento médico — consulte sempre um especialista qualificado.",
    onThisPage: "Nesta página",
    fields: {
      what: "O que é",
      symptoms: "Sintomas",
      frequency: "Frequência",
      sources: "Fontes",
    },
    pending: "[A escrever e verificar]",
    treatments: "Tratamentos possíveis →",
  },
};

export default function Complications() {
  const { lang } = useLang();
  const t = content[lang];
  const fields = Object.values(t.fields);

  return (
    <>
      <ReadingProgress />
      <Toc items={complications.map((c) => ({ id: c.id, label: c.name[lang] }))} />
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <Disclaimer>{t.disclaimer}</Disclaimer>

        <nav className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-subtle mb-3">{t.onThisPage}</h2>
          <ul className="flex flex-wrap gap-2">
            {complications.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-block text-sm font-medium px-3 py-1.5 rounded-full border border-brand-ink/30 text-brand-ink hover:bg-brand hover:text-white transition-colors"
                >
                  {c.name[lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {complications.map((c, i) => (
        <Section
          key={c.id}
          id={c.id}
          heading={c.name[lang]}
          icon={<ComplicationIcon id={c.id} />}
          alt={i % 2 === 0}
        >
          <dl className="space-y-5">
            {fields.map((label) => (
              <div key={label}>
                <dt className="text-sm font-semibold text-ink mb-2">{label}</dt>
                <dd>
                  <Placeholder className="py-3">{t.pending}</Placeholder>
                </dd>
              </div>
            ))}
          </dl>
          <Link
            href={`/treatments#${c.id}`}
            className="inline-block mt-6 text-sm font-semibold text-brand-ink hover:underline"
          >
            {t.treatments}
          </Link>
        </Section>
      ))}

      <Section>
        <ShareButtons />
      </Section>
    </>
  );
}
