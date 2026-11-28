"use client";

import { useLang } from "@/contexts/LanguageContext";
import { complications } from "@/data/complications";
import type { Story } from "@/data/stories";
import { ComplicationIcon } from "@/components/Icons";

/** Procedure · year · location line, plus symptom chips. Shared by the story list and story page. */
export default function StoryMeta({ story }: { story: Story }) {
  const { lang } = useLang();
  const details = [story.procedure, story.year, story.location?.[lang]].filter(Boolean).join(" · ");

  return (
    <div>
      <p className="text-sm text-subtle mb-3">{details}</p>
      <ul className="flex flex-wrap gap-2">
        {story.symptoms.map((id) => {
          const c = complications.find((x) => x.id === id);
          if (!c) return null;
          return (
            <li
              key={id}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-brand-ink/10 text-brand-ink"
            >
              <ComplicationIcon id={id} className="w-3.5 h-3.5" />
              {c.name[lang]}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
