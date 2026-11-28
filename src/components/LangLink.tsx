"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { localizePath } from "@/i18n";

/**
 * Drop-in replacement for next/link that adds the current language prefix:
 * <Link href="/my-story"> → /pt/my-story. Use it for every internal link.
 */
export default function LangLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { lang } = useLang();
  return <Link href={localizePath(lang, href)} {...props} />;
}
