"use client";

import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";

/**
 * Checklist of questions to ask before surgery. Readers can tick items and print the list.
 * Questions are placeholders — content to be written and verified.
 */
const text = {
  en: {
    heading: "Questions to Ask Your Surgeon",
    intro: "Take this list to your consultation. Tick each question as it gets answered.",
    questions: ["[Question 1]", "[Question 2]", "[Question 3]", "[Question 4]", "[Question 5]"],
    print: "Print list",
    progress: (n: number, total: number) => `${n} of ${total} answered`,
  },
  pt: {
    heading: "Perguntas para Fazer ao Seu Cirurgião",
    intro: "Leve esta lista para a consulta. Marque cada pergunta conforme for respondida.",
    questions: ["[Pergunta 1]", "[Pergunta 2]", "[Pergunta 3]", "[Pergunta 4]", "[Pergunta 5]"],
    print: "Imprimir lista",
    progress: (n: number, total: number) => `${n} de ${total} respondidas`,
  },
};

export default function SurgeonQuestions() {
  const { lang } = useLang();
  const t = text[lang];
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div id="surgeon-questions" className="print-area">
      <h2 className="text-3xl font-bold text-ink mb-4">{t.heading}</h2>
      <p className="text-lg text-muted leading-relaxed mb-8">{t.intro}</p>

      <ol className="space-y-3">
        {t.questions.map((q, i) => (
          <li key={i}>
            <label className="flex items-start gap-4 bg-surface/80 border border-line rounded-xl p-4 cursor-pointer hover:border-brand-ink/40 transition-colors">
              <input
                type="checkbox"
                checked={checked.has(i)}
                onChange={() => toggle(i)}
                className="mt-1 w-5 h-5 accent-brand-ink shrink-0"
              />
              <span className="text-subtle mr-1 font-semibold">{i + 1}.</span>
              <span className={`flex-1 ${checked.has(i) ? "line-through text-subtle" : "text-ink"}`}>{q}</span>
            </label>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between mt-6 no-print">
        <span className="text-sm text-subtle">{t.progress(checked.size, t.questions.length)}</span>
        <button
          onClick={() => window.print()}
          className="text-sm font-semibold border-2 border-brand-ink text-brand-ink px-5 py-2 rounded-lg hover:bg-brand-ink hover:text-page transition-colors"
        >
          🖨 {t.print}
        </button>
      </div>
    </div>
  );
}
