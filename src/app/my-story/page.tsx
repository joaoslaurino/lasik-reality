"use client";

import { useLang } from "@/contexts/LanguageContext";

const content = {
  en: { title: "My Story", body: "Coming soon." },
  pt: { title: "Minha História", body: "Em breve." },
};

export default function MyStory() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-gray-900 mb-4">
        {t.title}
      </h1>
      <p className="text-lg text-gray-600 leading-relaxed">{t.body}</p>
    </div>
  );
}
