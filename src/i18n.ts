/**
 * Language configuration. Every page lives under /en/... or /pt/...
 * (src/app/[lang]); src/proxy.ts redirects un-prefixed URLs to the right language.
 */
export const languages = ["en", "pt"] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = "en";

/** Cookie remembering the reader's explicit language choice (read by the proxy). */
export const LANG_COOKIE = "lang";

export const hasLanguage = (value: string): value is Language =>
  (languages as readonly string[]).includes(value);

/** "/my-story" → "/pt/my-story"; "/" → "/pt". Leaves external links, anchors and files untouched. */
export function localizePath(lang: Language, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [pathname, hash = ""] = path.split("#");
  const localized = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
  return hash ? `${localized}#${hash}` : localized;
}

/** "/pt/my-story" → "/my-story"; "/pt" → "/". */
export function stripLanguage(pathname: string): string {
  const parts = pathname.split("/");
  if (hasLanguage(parts[1] ?? "")) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/$/, "");
  }
  return pathname;
}
