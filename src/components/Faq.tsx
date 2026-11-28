"use client";

import { useLang } from "@/contexts/LanguageContext";
import { faq } from "@/data/faq";
import { RichText, plainText } from "@/components/Term";

const text = {
  en: { heading: "Frequently Asked Questions" },
  pt: { heading: "Perguntas Frequentes" },
};

/**
 * FAQ accordion built on native <details>/<summary>: works without JavaScript,
 * is keyboard accessible and its text stays searchable (Ctrl+F, search engines).
 * Also emits schema.org FAQPage data for search engines.
 */
export default function Faq() {
  const { lang } = useLang();
  const items = faq[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.a, lang) },
    })),
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-ink mb-8">{text[lang].heading}</h2>
      <div className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-lg font-semibold text-ink group-hover:text-brand-ink transition-colors">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 w-8 h-8 rounded-full border border-line text-brand-ink flex items-center justify-center text-xl leading-none transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-6 pr-12 text-muted leading-relaxed">
              <RichText text={item.a} />
            </p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
