import { NextResponse, type NextRequest } from "next/server";
import { defaultLanguage, hasLanguage, LANG_COOKIE, type Language } from "./i18n";

/**
 * Redirects URLs without a language prefix (/, /my-story, …) to /en/… or /pt/….
 * Choice order: saved cookie → browser Accept-Language → default (en).
 */
function pickLanguage(request: NextRequest): Language {
  const saved = request.cookies.get(LANG_COOKIE)?.value;
  if (saved && hasLanguage(saved)) return saved;

  const accept = request.headers.get("accept-language") ?? "";
  // Walk the browser's preferences in order; first supported one wins.
  for (const part of accept.split(",")) {
    const code = part.split(";")[0].trim().toLowerCase().slice(0, 2);
    if (hasLanguage(code)) return code;
  }
  return defaultLanguage;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLanguage(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLanguage(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and any file with an extension (icon.png, logo-eye.png, …).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
