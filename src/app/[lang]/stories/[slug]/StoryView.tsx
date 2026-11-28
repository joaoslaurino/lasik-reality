"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { getStory } from "@/data/stories";
import { Section } from "@/components/PageParts";
import StoryMeta from "@/components/StoryMeta";
import ShareButtons from "@/components/ShareButtons";
import ReadingProgress from "@/components/ReadingProgress";
import { RichText } from "@/components/Term";

const text = {
  en: { back: "All stories", by: "Shared by", own: "Have a story to share?", cta: "Send Your Story" },
  pt: { back: "Todas as histórias", by: "Compartilhada por", own: "Tem uma história para compartilhar?", cta: "Enviar Minha História" },
};

export default function StoryView({ slug }: { slug: string }) {
  const { lang } = useLang();
  const t = text[lang];
  const story = getStory(slug);
  if (!story) return null;

  return (
    <>
      <ReadingProgress />
      <section className="bg-brand dark:bg-[#12233a] text-white dark:text-ink">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <Link href="/stories" className="inline-block text-sm font-semibold text-blue-200 hover:text-white mb-6">
            ← {t.back}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{story.title[lang]}</h1>
          <p className="text-blue-100">
            {t.by} <span className="font-semibold text-white dark:text-ink">{story.name}</span>
          </p>
        </div>
      </section>

      <Section>
        <div className="mb-10 pb-8 border-b border-line">
          <StoryMeta story={story} />
        </div>
        <div className="space-y-5 text-lg text-muted leading-relaxed">
          {story.body[lang].map((p, i) => (
            <p key={i}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-line">
          <ShareButtons />
        </div>
      </Section>

      <Section alt>
        <p className="text-lg text-muted mb-6">{t.own}</p>
        <Link
          href="/contact?subject=story"
          className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
        >
          {t.cta}
        </Link>
      </Section>
    </>
  );
}
