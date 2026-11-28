"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { stories } from "@/data/stories";
import { PageHeader, Section } from "@/components/PageParts";
import StoryMeta from "@/components/StoryMeta";
import Reveal from "@/components/Reveal";

const content = {
  en: {
    title: "Patient Stories",
    intro: "You are not alone. These are experiences shared by other people living with complications after refractive surgery.",
    read: "Read story",
    empty: "No stories yet. Yours could be the first.",
    shareHeading: "Share Your Story",
    shareBody:
      "Telling your story can help someone make a more informed decision. You choose how you are identified, and nothing is published without your permission.",
    shareCta: "Send Your Story",
  },
  pt: {
    title: "Outros Pacientes",
    intro: "Você não está sozinho. Estas são experiências compartilhadas por outras pessoas que convivem com complicações após a cirurgia refrativa.",
    read: "Ler história",
    empty: "Ainda não há histórias. A sua pode ser a primeira.",
    shareHeading: "Compartilhe Sua História",
    shareBody:
      "Contar sua história pode ajudar alguém a tomar uma decisão mais informada. Você escolhe como quer ser identificado, e nada é publicado sem a sua autorização.",
    shareCta: "Enviar Minha História",
  },
};

export default function Stories() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        {stories.length === 0 ? (
          <p className="text-lg text-muted">{t.empty}</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stories.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 2) * 120} className="h-full">
                  <Link
                    href={`/stories/${s.slug}`}
                    className="group h-full flex flex-col bg-surface/80 border border-line rounded-xl p-6 hover:border-brand-ink/40 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <p className="text-sm font-semibold text-brand-ink mb-1">{s.name}</p>
                    <h2 className="text-xl font-semibold text-ink mb-3">{s.title[lang]}</h2>
                    <p className="text-sm text-muted leading-relaxed mb-5 flex-1">{s.summary[lang]}</p>
                    <StoryMeta story={s} />
                    <span className="mt-5 text-sm font-semibold text-brand-ink group-hover:underline">{t.read} →</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section heading={t.shareHeading} alt>
        <p className="text-lg text-muted leading-relaxed mb-6">{t.shareBody}</p>
        <Link
          href="/contact?subject=story"
          className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
        >
          {t.shareCta}
        </Link>
      </Section>
    </>
  );
}
