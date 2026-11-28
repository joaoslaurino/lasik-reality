"use client";

import { useState, type ReactNode } from "react";
import { useLang } from "@/contexts/LanguageContext";

/**
 * Share the current page. Links are built at click time from the real URL and title,
 * so nothing differs between server and client render.
 */
const text = {
  en: { heading: "Share this page", copy: "Copy link", copied: "Link copied!", email: "Email" },
  pt: { heading: "Compartilhe esta página", copy: "Copiar link", copied: "Link copiado!", email: "E-mail" },
};

type Target = { id: string; label: string; icon: ReactNode; url: (u: string, t: string) => string };

const targets: Target[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: (u, t) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}`,
    icon: <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 5 5.1-1.3A9.8 9.8 0 1 0 12 2.2zm5.6 13.8c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.5.3.6.9 2.1 1 2.2.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6 0l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />,
  },
  {
    id: "facebook",
    label: "Facebook",
    url: (u) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`,
    icon: <path d="M13.5 22v-8.3h2.8l.4-3.2h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V4a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />,
  },
  {
    id: "x",
    label: "X",
    url: (u, t) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`,
    icon: <path d="M17.8 3h3.1l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.5 21H2.4l7.2-8.2L2 3h6.3l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`,
    icon: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.75z" />,
  },
];

export default function ShareButtons() {
  const { lang } = useLang();
  const t = text[lang];
  const [copied, setCopied] = useState(false);

  const open = (target: Target) => {
    window.open(target.url(window.location.href, document.title), "_blank", "noopener,noreferrer,width=640,height=600");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const email = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(window.location.href)}`;
  };

  const btn =
    "w-11 h-11 rounded-full border border-line bg-surface/80 text-brand-ink flex items-center justify-center hover:bg-brand hover:text-white hover:border-brand transition-colors";

  return (
    <div className="no-print">
      <p className="text-sm font-semibold text-ink mb-3">{t.heading}</p>
      <div className="flex flex-wrap items-center gap-2">
        {targets.map((target) => (
          <button key={target.id} type="button" onClick={() => open(target)} aria-label={target.label} title={target.label} className={btn}>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {target.icon}
            </svg>
          </button>
        ))}
        <button type="button" onClick={email} aria-label={t.email} title={t.email} className={btn}>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
        </button>
        <button type="button" onClick={copy} aria-label={t.copy} title={t.copy} className={btn}>
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
            <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
          </svg>
        </button>
        <span role="status" className="text-sm text-brand-ink font-semibold ml-1">
          {copied ? t.copied : ""}
        </span>
      </div>
    </div>
  );
}
