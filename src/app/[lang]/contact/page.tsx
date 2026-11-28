"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section, Placeholder } from "@/components/PageParts";

/**
 * Contact form, delivered by Web3Forms (https://web3forms.com — free tier, no backend needed).
 * Set NEXT_PUBLIC_WEB3FORMS_KEY to the access key from web3forms.com (see .env.example).
 * The key is public by design: it only lets people send messages to your inbox.
 * Without a key the form shows a "not connected yet" notice instead of sending.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const SUBJECTS = ["story", "question", "correction", "other"] as const;
type Subject = (typeof SUBJECTS)[number];

const content = {
  en: {
    title: "Contact",
    intro: "Went through something similar, have a question or found an error on the site? Get in touch.",
    name: "Name",
    email: "Email",
    subject: "Subject",
    subjects: { story: "Share my story", question: "Question", correction: "Correction / source", other: "Other" },
    message: "Message",
    send: "Send",
    sending: "Sending…",
    success: "Thank you! Your message was sent. I'll reply as soon as I can.",
    error: "Sorry, something went wrong. Please try again in a few minutes.",
    notConnected: "The form is not connected yet — messages are not being sent.",
    privacy: "[Privacy note: how contact data is used, with a link to the privacy page]",
    otherHeading: "Other ways to reach me",
    other: "[Email address, social media, support groups]",
  },
  pt: {
    title: "Contato",
    intro: "Passou por algo parecido, tem alguma dúvida ou encontrou um erro no site? Entre em contato.",
    name: "Nome",
    email: "E-mail",
    subject: "Assunto",
    subjects: {
      story: "Compartilhar minha história",
      question: "Dúvida",
      correction: "Correção / fonte",
      other: "Outro",
    },
    message: "Mensagem",
    send: "Enviar",
    sending: "Enviando…",
    success: "Obrigado! Sua mensagem foi enviada. Responderei assim que possível.",
    error: "Desculpe, algo deu errado. Tente novamente em alguns minutos.",
    notConnected: "O formulário ainda não está conectado — as mensagens não estão sendo enviadas.",
    privacy: "[Aviso de privacidade: como os dados de contato são usados, com link para a página de privacidade]",
    otherHeading: "Outras formas de contato",
    other: "[E-mail, redes sociais, grupos de apoio]",
  },
};

const inputClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/40 focus:border-brand-ink";

type Status = "idle" | "sending" | "success" | "error" | "not-connected";

export default function Contact() {
  const { lang } = useLang();
  const t = content[lang];
  const [status, setStatus] = useState<Status>("idle");
  const subjectRef = useRef<HTMLSelectElement>(null);

  // Preselect the subject from the URL, e.g. /pt/contact?subject=story (used by "Share your story").
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("subject");
    if (preset && (SUBJECTS as readonly string[]).includes(preset) && subjectRef.current) {
      subjectRef.current.value = preset;
    }
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ACCESS_KEY) {
      setStatus("not-connected");
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    const subjectKey = data.get("subject") as Subject;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `[LASIK Reality] ${content.en.subjects[subjectKey] ?? subjectKey}`,
          from_name: "LASIK Reality website",
          name: data.get("name"),
          email: data.get("email"),
          topic: content.en.subjects[subjectKey] ?? subjectKey,
          language: lang,
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-sm font-semibold text-ink mb-1.5">{t.name}</span>
              <input type="text" name="name" required autoComplete="name" className={inputClass} />
            </label>
            <label className="block">
              <span className="block text-sm font-semibold text-ink mb-1.5">{t.email}</span>
              <input type="email" name="email" required autoComplete="email" className={inputClass} />
            </label>
          </div>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-1.5">{t.subject}</span>
            <select ref={subjectRef} name="subject" defaultValue="question" className={inputClass}>
              {SUBJECTS.map((key) => (
                <option key={key} value={key}>
                  {t.subjects[key]}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-1.5">{t.message}</span>
            <textarea name="message" rows={6} required className={inputClass} />
          </label>

          {/* Honeypot: hidden from people, bots tick it and the submission is discarded. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <p className="text-xs text-subtle">{t.privacy}</p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors disabled:opacity-60 disabled:cursor-wait"
          >
            {status === "sending" ? t.sending : t.send}
          </button>

          <p role="status" className="text-sm min-h-5">
            {status === "success" && <span className="text-green-700 dark:text-green-400">{t.success}</span>}
            {status === "error" && <span className="text-red-700 dark:text-red-400">{t.error}</span>}
            {status === "not-connected" && <span className="text-amber-700 dark:text-amber-400">{t.notConnected}</span>}
          </p>
        </form>
      </Section>

      <Section heading={t.otherHeading} alt>
        <Placeholder>{t.other}</Placeholder>
      </Section>
    </>
  );
}
