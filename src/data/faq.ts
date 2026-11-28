import type { Language } from "@/i18n";

/**
 * Frequently asked questions (shown in <Faq />).
 * Placeholders — every answer must be written and verified before hosting.
 */
export const faq: Record<Language, { q: string; a: string }[]> = {
  en: [
    { q: "[Question 1 — e.g. Is LASIK safe?]", a: "[Answer to be written and verified]" },
    { q: "[Question 2 — e.g. How common are complications?]", a: "[Answer to be written and verified]" },
    { q: "[Question 3 — e.g. Can the damage be reversed?]", a: "[Answer to be written and verified]" },
    { q: "[Question 4 — e.g. Who is not a good candidate?]", a: "[Answer to be written and verified]" },
    { q: "[Question 5 — e.g. What are the alternatives?]", a: "[Answer to be written and verified]" },
    { q: "[Question 6]", a: "[Answer to be written and verified]" },
  ],
  pt: [
    { q: "[Pergunta 1 — ex.: O LASIK é seguro?]", a: "[Resposta a escrever e verificar]" },
    { q: "[Pergunta 2 — ex.: Qual a frequência das complicações?]", a: "[Resposta a escrever e verificar]" },
    { q: "[Pergunta 3 — ex.: Os danos podem ser revertidos?]", a: "[Resposta a escrever e verificar]" },
    { q: "[Pergunta 4 — ex.: Quem não é um bom candidato?]", a: "[Resposta a escrever e verificar]" },
    { q: "[Pergunta 5 — ex.: Quais são as alternativas?]", a: "[Resposta a escrever e verificar]" },
    { q: "[Pergunta 6]", a: "[Resposta a escrever e verificar]" },
  ],
};
