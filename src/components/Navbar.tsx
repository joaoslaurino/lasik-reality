"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/LangLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang } from "@/contexts/LanguageContext";
import { nav, pages, type NavItem } from "@/data/pages";
import { stripLanguage } from "@/i18n";
import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";
import FontSizeToggle from "./FontSizeToggle";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
    </svg>
  );
}

/** Desktop dropdown: opens on hover (mouse) or click; closes on outside click, Escape or navigation. */
function Dropdown({ item, pathname }: { item: Extract<NavItem, { type: "group" }>; pathname: string }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = item.pages.some((p) => isActive(pathname, pages[p].href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const cancelClose = () => closeTimer.current && clearTimeout(closeTimer.current);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`flex items-center gap-1 text-lg font-semibold transition-colors whitespace-nowrap ${
          active ? "text-white" : "text-blue-200 hover:text-white"
        }`}
      >
        {item.label[lang]}
        <Chevron open={open} />
      </button>
      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
          <ul className="min-w-56 rounded-xl bg-surface border border-line shadow-xl p-2">
            {item.pages.map((key) => {
              const page = pages[key];
              const current = isActive(pathname, page.href);
              return (
                <li key={key}>
                  <Link
                    href={page.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      current ? "bg-brand-ink/10 text-brand-ink" : "text-ink hover:bg-brand-ink/5"
                    }`}
                  >
                    {page.title[lang]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { lang } = useLang();
  const pathname = stripLanguage(usePathname());
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    `text-lg font-semibold transition-colors whitespace-nowrap ${
      isActive(pathname, href) ? "text-white" : "text-blue-200 hover:text-white"
    }`;

  return (
    <header className="w-full bg-brand dark:bg-[#0e1828] border-b border-brand-dark dark:border-line sticky top-0 z-50">
      <nav className="w-full px-4 sm:px-6 py-2 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left — logo */}
        <div className="flex items-center lg:justify-start xl:justify-center">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 py-1">
            <Image src="/logo-eye.png" alt="LASIK Reality" width={62} height={40} priority />
            <span className="hidden sm:inline font-heading text-xl font-semibold text-white tracking-tight whitespace-nowrap">
              LASIK Reality
            </span>
          </Link>
        </div>

        {/* Center — navigation (desktop) */}
        <div className="hidden lg:flex items-center justify-center gap-7">
          {nav.map((item) =>
            item.type === "group" ? (
              <Dropdown key={item.id} item={item} pathname={pathname} />
            ) : (
              <Link
                key={item.page}
                href={pages[item.page].href}
                className={linkClass(pages[item.page].href)}
                aria-current={isActive(pathname, pages[item.page].href) ? "page" : undefined}
              >
                {pages[item.page].title[lang]}
              </Link>
            )
          )}
        </div>

        {/* Right — reading controls, language, menu button (mobile) */}
        <div className="flex items-center justify-end gap-0.5 sm:gap-1.5">
          <FontSizeToggle />
          <ThemeToggle />
          <LanguageSelector />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="lg:hidden p-2 rounded-md text-blue-100 hover:text-white hover:bg-white/10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu — grouped */}
      {open && (
        <div className="lg:hidden border-t border-white/10 px-6 py-5 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Link href="/" onClick={() => setOpen(false)} className={`${linkClass("/")} block mb-5`}>
            {pages.home.title[lang]}
          </Link>
          <div className="space-y-5">
            {nav.map((item) =>
              item.type === "group" ? (
                <div key={item.id}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-300/80 mb-2">
                    {item.label[lang]}
                  </p>
                  <div className="flex flex-col gap-2 pl-3 border-l border-white/15">
                    {item.pages.map((key) => (
                      <Link
                        key={key}
                        href={pages[key].href}
                        onClick={() => setOpen(false)}
                        className={linkClass(pages[key].href)}
                      >
                        {pages[key].title[lang]}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.page}
                  href={pages[item.page].href}
                  onClick={() => setOpen(false)}
                  className={`${linkClass(pages[item.page].href)} block`}
                >
                  {pages[item.page].title[lang]}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
