"use client";

import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section, Placeholder, ImageSlot } from "@/components/PageParts";

const content = {
  en: {
    title: "Images",
    intro: "Simulations and real records of how vision can change after LASIK.",
    simulationsHeading: "Vision Simulations",
    simulationsBody: "Side-by-side comparisons of normal vision and vision with each aberration.",
    normal: "Normal vision",
    affected: "After LASIK",
    simulations: ["Halos", "Starbursts", "Ghosting / double vision", "Loss of contrast"],
    examsHeading: "Exams",
    examsBody: "Corneal topography and other exam results.",
    exam: "Exam",
    caption: "[Caption and source]",
  },
  pt: {
    title: "Imagens",
    intro: "Simulações e registros reais de como a visão pode mudar após o LASIK.",
    simulationsHeading: "Simulações de Visão",
    simulationsBody: "Comparações lado a lado entre a visão normal e a visão com cada aberração.",
    normal: "Visão normal",
    affected: "Após o LASIK",
    simulations: ["Halos", "Raios de luz (starbursts)", "Imagem fantasma / visão dupla", "Perda de contraste"],
    examsHeading: "Exames",
    examsBody: "Topografia corneana e outros resultados de exames.",
    exam: "Exame",
    caption: "[Legenda e fonte]",
  },
};

export default function Images() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section heading={t.simulationsHeading}>
        <p className="text-lg text-muted leading-relaxed mb-10">{t.simulationsBody}</p>
        <div className="space-y-12">
          {t.simulations.map((name) => (
            <figure key={name}>
              <h3 className="text-xl font-semibold text-ink mb-4">{name}</h3>
              <div className="grid grid-cols-2 gap-4">
                <ImageSlot label={t.normal} className="aspect-[4/3]" />
                <ImageSlot label={t.affected} className="aspect-[4/3]" />
              </div>
              <figcaption className="mt-3">
                <Placeholder className="py-2">{t.caption}</Placeholder>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section heading={t.examsHeading} alt>
        <p className="text-lg text-muted leading-relaxed mb-8">{t.examsBody}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <figure key={n}>
              <ImageSlot label={`${t.exam} ${n}`} />
              <figcaption className="text-xs text-subtle mt-2">{t.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
