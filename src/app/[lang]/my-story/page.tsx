"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section, Placeholder, ImageSlot } from "@/components/PageParts";
import ReadingProgress from "@/components/ReadingProgress";
import Toc from "@/components/Toc";
import ShareButtons from "@/components/ShareButtons";

const content = {
  en: {
    title: "My Story",
    intro: "A personal account of what happened before, during and after my LASIK surgery.",
    timelineHeading: "Timeline",
    timeline: [
      { phase: "Before surgery", date: "[Date]", body: "[Why I chose LASIK, the consultation, what I was told.]" },
      { phase: "Surgery day", date: "[Date]", body: "[How the procedure went.]" },
      { phase: "First weeks", date: "[Period]", body: "[First symptoms and recovery.]" },
      { phase: "First months", date: "[Period]", body: "[How symptoms evolved, doctors visited.]" },
      { phase: "Today", date: "[Date]", body: "[Current situation and daily life.]" },
    ],
    photosHeading: "Photos & Documents",
    photo: "Photo",
    wishHeading: "What I Wish I Had Known",
    wish: ["[Point 1]", "[Point 2]", "[Point 3]"],
    ctaText: "Learn more about the complications mentioned in my story.",
    cta: "See Complications",
  },
  pt: {
    title: "Minha História",
    intro: "Um relato pessoal do que aconteceu antes, durante e depois da minha cirurgia LASIK.",
    timelineHeading: "Linha do Tempo",
    timeline: [
      { phase: "Antes da cirurgia", date: "[Data]", body: "[Por que escolhi o LASIK, a consulta, o que me disseram.]" },
      { phase: "Dia da cirurgia", date: "[Data]", body: "[Como foi o procedimento.]" },
      { phase: "Primeiras semanas", date: "[Período]", body: "[Primeiros sintomas e recuperação.]" },
      { phase: "Primeiros meses", date: "[Período]", body: "[Como os sintomas evoluíram, médicos consultados.]" },
      { phase: "Hoje", date: "[Data]", body: "[Situação atual e o dia a dia.]" },
    ],
    photosHeading: "Fotos e Documentos",
    photo: "Foto",
    wishHeading: "O que Eu Queria Ter Sabido",
    wish: ["[Ponto 1]", "[Ponto 2]", "[Ponto 3]"],
    ctaText: "Saiba mais sobre as complicações citadas na minha história.",
    cta: "Ver Complicações",
  },
};

export default function MyStory() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <ReadingProgress />
      <Toc
        items={[
          { id: "timeline", label: t.timelineHeading },
          { id: "photos", label: t.photosHeading },
          { id: "wish", label: t.wishHeading },
        ]}
      />
      <PageHeader title={t.title} intro={t.intro} />

      <Section id="timeline" heading={t.timelineHeading}>
        <ol className="relative border-l-2 border-brand-ink/30 ml-2 space-y-10">
          {t.timeline.map((item) => (
            <li key={item.phase} className="pl-8 relative">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-brand-ink" />
              <p className="text-xs font-semibold uppercase tracking-wide text-subtle mb-1">{item.date}</p>
              <h3 className="text-xl font-semibold text-ink mb-3">{item.phase}</h3>
              <Placeholder>{item.body}</Placeholder>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="photos" heading={t.photosHeading} alt>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <ImageSlot key={n} label={`${t.photo} ${n}`} />
          ))}
        </div>
      </Section>

      <Section id="wish" heading={t.wishHeading}>
        <ul className="space-y-3">
          {t.wish.map((w) => (
            <li key={w} className="flex gap-3">
              <span className="text-brand-ink font-bold">•</span>
              <Placeholder className="flex-1 py-3">{w}</Placeholder>
            </li>
          ))}
        </ul>
      </Section>

      <Section alt>
        <p className="text-lg text-muted mb-6">{t.ctaText}</p>
        <Link
          href="/complications"
          className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
        >
          {t.cta}
        </Link>
        <div className="mt-10 pt-8 border-t border-line">
          <ShareButtons />
        </div>
      </Section>
    </>
  );
}
