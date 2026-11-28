"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section } from "@/components/PageParts";
import Faq from "@/components/Faq";

const content = {
  en: {
    title: "Frequently Asked Questions",
    intro: "Straight answers to the questions people most often ask about LASIK risks.",
    more: "Didn't find your question?",
    cta: "Ask me",
  },
  pt: {
    title: "Perguntas Frequentes",
    intro: "Respostas diretas para as dúvidas mais comuns sobre os riscos do LASIK.",
    more: "Não encontrou sua pergunta?",
    cta: "Pergunte aqui",
  },
};

export default function FaqPage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <Section>
        <Faq heading={false} />
      </Section>
      <Section alt>
        <p className="text-lg text-muted mb-6">{t.more}</p>
        <Link
          href="/contact"
          className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
        >
          {t.cta}
        </Link>
      </Section>
    </>
  );
}
