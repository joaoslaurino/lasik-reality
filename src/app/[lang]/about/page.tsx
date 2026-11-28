"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section, Placeholder, ImageSlot } from "@/components/PageParts";

const content = {
  en: {
    title: "About",
    intro: "Who is behind LASIK Reality, and why this site exists.",
    whoHeading: "Who I Am",
    who: "[Short introduction: who you are, when you had LASIK, and how it affects your life today.]",
    photo: "Photo (optional)",
    whyHeading: "Why This Site Exists",
    why: "[Why you created the site and what you hope readers take away from it.]",
    principlesHeading: "How Information Is Checked",
    principles: [
      {
        title: "Reliable sources",
        body: "Every fact on this site is checked against reliable sources such as scientific studies and official health agencies before it is published.",
      },
      {
        title: "Plain language",
        body: "Medical terms are explained in simple words, with a glossary for anything technical.",
      },
      {
        title: "Honest, not alarmist",
        body: "The goal is informed consent, not fear. LASIK works well for many people, and you deserve the full picture before deciding.",
      },
      {
        title: "Corrections welcome",
        body: "If you find an error or a better source, please get in touch and it will be reviewed.",
      },
    ],
    independenceHeading: "Independence",
    independence: "[Statement about funding and conflicts of interest, e.g. no sponsors and no ties to clinics.]",
    contactText: "Questions, corrections or your own story to share?",
    contact: "Get in Touch",
  },
  pt: {
    title: "Sobre",
    intro: "Quem está por trás do LASIK Reality e por que este site existe.",
    whoHeading: "Quem Sou Eu",
    who: "[Breve apresentação: quem você é, quando fez o LASIK e como isso afeta sua vida hoje.]",
    photo: "Foto (opcional)",
    whyHeading: "Por que Este Site Existe",
    why: "[Por que você criou o site e o que espera que os leitores levem dele.]",
    principlesHeading: "Como as Informações São Verificadas",
    principles: [
      {
        title: "Fontes confiáveis",
        body: "Cada informação deste site é conferida em fontes confiáveis, como estudos científicos e órgãos oficiais de saúde, antes de ser publicada.",
      },
      {
        title: "Linguagem simples",
        body: "Os termos médicos são explicados em palavras simples, com um glossário para tudo o que for técnico.",
      },
      {
        title: "Honesto, não alarmista",
        body: "O objetivo é a decisão informada, não o medo. O LASIK funciona bem para muitas pessoas, e você merece conhecer o quadro completo antes de decidir.",
      },
      {
        title: "Correções são bem-vindas",
        body: "Se encontrar um erro ou uma fonte melhor, entre em contato e o ponto será revisado.",
      },
    ],
    independenceHeading: "Independência",
    independence: "[Declaração sobre financiamento e conflitos de interesse, ex.: sem patrocinadores e sem vínculo com clínicas.]",
    contactText: "Dúvidas, correções ou a sua própria história para compartilhar?",
    contact: "Entre em Contato",
  },
};

export default function About() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section heading={t.whoHeading}>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_12rem] gap-6 items-start">
          <Placeholder>{t.who}</Placeholder>
          <ImageSlot label={t.photo} className="aspect-square max-w-48" />
        </div>
      </Section>

      <Section heading={t.whyHeading} alt>
        <Placeholder>{t.why}</Placeholder>
      </Section>

      <Section heading={t.principlesHeading}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {t.principles.map((p) => (
            <div key={p.title} className="bg-surface/80 border border-line rounded-xl p-6">
              <h3 className="text-lg font-semibold text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={t.independenceHeading} alt>
        <Placeholder>{t.independence}</Placeholder>
      </Section>

      <Section>
        <p className="text-lg text-muted mb-6">{t.contactText}</p>
        <Link
          href="/contact"
          className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
        >
          {t.contact}
        </Link>
      </Section>
    </>
  );
}
