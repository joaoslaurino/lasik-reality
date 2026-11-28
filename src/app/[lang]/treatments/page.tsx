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
    title: "Treatments",
    intro: "Treatment options for each complication, and what has or hasn't worked in my experience.",
    disclaimer: "Treatments must be prescribed and followed by an eye-care professional. Nothing on this page replaces a medical consultation.",
    options: "Treatment options",
    option: "[Treatment — description, evidence, sources]",
    experience: "My experience",
    experienceBody: "[What I tried and the results]",
    back: "← About this complication",
  },
  pt: {
    title: "Tratamentos",
    intro: "Opções de tratamento para cada complicação e o que funcionou ou não na minha experiência.",
    disclaimer: "Tratamentos devem ser prescritos e acompanhados por um oftalmologista. Nada nesta página substitui uma consulta médica.",
    options: "Opções de tratamento",
    option: "[Tratamento — descrição, evidências, fontes]",
    experience: "Minha experiência",
    experienceBody: "[O que eu experimentei e os resultados]",
    back: "← Sobre esta complicação",
  },
};

export default function Treatments() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <ReadingProgress />
      <Toc items={complications.map((c) => ({ id: c.id, label: c.name[lang] }))} />
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <Disclaimer>{t.disclaimer}</Disclaimer>
      </Section>

      {complications.map((c, i) => (
        <Section
          key={c.id}
          id={c.id}
          heading={c.name[lang]}
          icon={<ComplicationIcon id={c.id} />}
          alt={i % 2 === 0}
        >
          <h3 className="text-sm font-semibold text-ink mb-3">{t.options}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[1, 2].map((n) => (
              <Placeholder key={n}>{t.option}</Placeholder>
            ))}
          </div>

          <h3 className="text-sm font-semibold text-ink mb-3">{t.experience}</h3>
          <Placeholder>{t.experienceBody}</Placeholder>

          <Link
            href={`/complications#${c.id}`}
            className="inline-block mt-6 text-sm font-semibold text-brand-ink hover:underline"
          >
            {t.back}
          </Link>
        </Section>
      ))}

      <Section>
        <ShareButtons />
      </Section>
    </>
  );
}
