"use client";

import { useLang } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { PageHeader, Section, Disclaimer } from "@/components/PageParts";

type Resource = {
  name: string;
  /** Leave empty until the link has been checked — it renders as pending. */
  url: string;
  description: Record<Language, string>;
};

type Category = {
  id: string;
  title: Record<Language, string>;
  resources: Resource[];
};

// Every entry must be verified (URL + description) before hosting.
const categories: Category[] = [
  {
    id: "official",
    title: { en: "Official Agencies", pt: "Órgãos Oficiais" },
    resources: [
      {
        name: "FDA",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
      {
        name: "[Agency]",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
    ],
  },
  {
    id: "patients",
    title: { en: "Patient Communities", pt: "Comunidades de Pacientes" },
    resources: [
      {
        name: "LASIK Complications",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
      {
        name: "[Community]",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
    ],
  },
  {
    id: "studies",
    title: { en: "Scientific Studies", pt: "Estudos Científicos" },
    resources: [
      {
        name: "[Study]",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
    ],
  },
  {
    id: "media",
    title: { en: "News & Media", pt: "Notícias e Mídia" },
    resources: [
      {
        name: "[Article / video]",
        url: "",
        description: { en: "[Description to be written]", pt: "[Descrição a escrever]" },
      },
    ],
  },
];

const content = {
  en: {
    title: "Links",
    intro: "Official sources, patient communities and research to help you make an informed decision.",
    disclaimer: "External sites are not controlled by LASIK Reality. Their inclusion here does not mean endorsement of all their content.",
    pending: "Link pending",
    visit: "Visit",
  },
  pt: {
    title: "Links",
    intro: "Fontes oficiais, comunidades de pacientes e pesquisas para ajudar você a tomar uma decisão informada.",
    disclaimer: "Os sites externos não são controlados pelo LASIK Reality. A inclusão aqui não significa endosso de todo o seu conteúdo.",
    pending: "Link pendente",
    visit: "Acessar",
  },
};

export default function Links() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <Disclaimer>{t.disclaimer}</Disclaimer>
      </Section>

      {categories.map((cat, i) => (
        <Section key={cat.id} id={cat.id} heading={cat.title[lang]} alt={i % 2 === 0}>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cat.resources.map((r) => (
              <li key={r.name} className="bg-surface/80 rounded-xl border border-line p-5 flex flex-col">
                <h3 className="text-lg font-semibold text-ink mb-1">{r.name}</h3>
                <p className="text-sm text-muted leading-relaxed flex-1">{r.description[lang]}</p>
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-sm font-semibold text-brand-ink hover:underline"
                  >
                    {t.visit} ↗
                  </a>
                ) : (
                  <span className="mt-4 text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                    {t.pending}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
