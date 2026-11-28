import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStory, stories } from "@/data/stories";
import { hasLanguage } from "@/i18n";
import { siteName } from "@/lib/site";
import StoryView from "./StoryView";

// Unknown slugs are unmatched routes → the global 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/stories/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const story = getStory(slug);
  if (!story || !hasLanguage(lang)) return {};
  return {
    // Absolute: the /stories layout sets its own title, which stops the root "%s · LASIK Reality" template.
    title: { absolute: `${story.title[lang]} · ${siteName}` },
    description: story.summary[lang],
    alternates: {
      canonical: `/${lang}/stories/${slug}`,
      languages: { en: `/en/stories/${slug}`, "pt-BR": `/pt/stories/${slug}` },
    },
    openGraph: { title: story.title[lang], description: story.summary[lang], type: "article" },
  };
}

export default async function StoryPage({ params }: PageProps<"/[lang]/stories/[slug]">) {
  const { slug } = await params;
  if (!getStory(slug)) notFound();
  return <StoryView slug={slug} />;
}
