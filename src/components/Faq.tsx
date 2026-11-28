"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { faq } from "@/data/faq";
import { RichText, plainText } from "@/components/Term";

const text = {
  en: { heading: "Frequently Asked Questions", seeAll: "See all questions" },
  pt: { heading: "Perguntas Frequentes", seeAll: "Ver todas as perguntas" },
};

/**
 * FAQ accordion built on native <details>/<summary>: works without JavaScript,
 * is keyboard accessible and its text stays searchable (Ctrl+F, search engines).
 *
 * - `limit`: show only the first N questions plus a link to the full /faq page (homepage teaser).
 * - `heading`: set to false when the page already has its own title.
 * The schema.org FAQPage data is emitted only for the full list, to avoid duplicates.
 */
export default function Faq({ limit, heading = true }: { limit?: number; heading?: boolean }) {
  const { lang } = useLang();
  const all = faq[lang];
  const items = limit ? all.slice(0, limit) : all;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.a, lang) },
    })),
  };

  return (
    <div>
      {heading && <h2 className="text-3xl font-bold text-ink mb-8">{text[lang].heading}</h2>}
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
      {limit && all.length > limit && (
        <Link href="/faq" className="inline-block mt-6 text-sm font-semibold text-brand-ink hover:underline">
          {text[lang].seeAll} →
        </Link>
      )}
      {!limit && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
    </div>
  );
}
