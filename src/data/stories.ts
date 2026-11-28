import type { Language } from "@/i18n";

/**
 * Patient stories shown on /stories and /stories/[slug].
 *
 * Privacy rules:
 *  - Publish only with the person's written permission: fill `consent` with the date and how it
 *    was given (e.g. "2026-12-01, by email"). Stories without consent are never shown.
 *  - Use only the name the person chose (a first name, initials or "Anonymous").
 *
 * The two entries below are placeholders to show the layout — replace or delete them.
 */
export type Story = {
  slug: string;
  /** Display name chosen by the person. */
  name: string;
  /** Country / region, optional. */
  location?: Record<Language, string>;
  procedure: "LASIK" | "PRK" | "SMILE" | "LASEK" | "Other";
  /** Year of surgery, optional. */
  year?: number;
  /** Complication ids from src/data/complications.ts. */
  symptoms: string[];
  title: Record<Language, string>;
  summary: Record<Language, string>;
  /** Paragraphs. */
  body: Record<Language, string[]>;
  /** Written permission record. Required for the story to be published. */
  consent: string | null;
  /** Marks layout placeholders so they're easy to find and remove. */
  placeholder?: boolean;
};

const allStories: Story[] = [
  {
    slug: "example-1",
    name: "[Name]",
    location: { en: "[Country]", pt: "[País]" },
    procedure: "LASIK",
    year: 2015,
    symptoms: ["halos", "dry-eye"],
    title: { en: "[Story title]", pt: "[Título da história]" },
    summary: { en: "[One or two sentences summarising the story.]", pt: "[Uma ou duas frases resumindo a história.]" },
    body: {
      en: ["[Paragraph 1]", "[Paragraph 2]", "[Paragraph 3]"],
      pt: ["[Parágrafo 1]", "[Parágrafo 2]", "[Parágrafo 3]"],
    },
    consent: "placeholder",
    placeholder: true,
  },
  {
    slug: "example-2",
    name: "[Anonymous]",
    procedure: "LASIK",
    year: 2019,
    symptoms: ["hoa", "pain"],
    title: { en: "[Story title]", pt: "[Título da história]" },
    summary: { en: "[One or two sentences summarising the story.]", pt: "[Uma ou duas frases resumindo a história.]" },
    body: {
      en: ["[Paragraph 1]", "[Paragraph 2]"],
      pt: ["[Parágrafo 1]", "[Parágrafo 2]"],
    },
    consent: "placeholder",
    placeholder: true,
  },
];

/** Only stories with a consent record are ever published. */
export const stories = allStories.filter((s) => s.consent);

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
