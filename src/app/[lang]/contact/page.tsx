"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { PageHeader, Section, Placeholder } from "@/components/PageParts";

const content = {
  en: {
    title: "Contact",
    intro: "Went through something similar, have a question or found an error on the site? Get in touch.",
    name: "Name",
    email: "Email",
    subject: "Subject",
    subjects: ["Share my story", "Question", "Correction / source", "Other"],
    message: "Message",
    send: "Send",
    notConnected: "The form is not connected yet — messages are not being sent.",
    otherHeading: "Other ways to reach me",
    other: "[Email address, social media, support groups]",
  },
  pt: {
    title: "Contato",
    intro: "Passou por algo parecido, tem alguma dúvida ou encontrou um erro no site? Entre em contato.",
    name: "Nome",
    email: "E-mail",
    subject: "Assunto",
    subjects: ["Compartilhar minha história", "Dúvida", "Correção / fonte", "Outro"],
    message: "Mensagem",
    send: "Enviar",
    notConnected: "O formulário ainda não está conectado — as mensagens não estão sendo enviadas.",
    otherHeading: "Outras formas de contato",
    other: "[E-mail, redes sociais, grupos de apoio]",
  },
};

const inputClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/40 focus:border-brand-ink";

export default function Contact() {
  const { lang } = useLang();
  const t = content[lang];
  const [submitted, setSubmitted] = useState(false);

  // TODO: connect to an email/form service before hosting.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />

      <Section>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-sm font-semibold text-ink mb-1.5">{t.name}</span>
              <input type="text" name="name" required className={inputClass} />
            </label>
            <label className="block">
              <span className="block text-sm font-semibold text-ink mb-1.5">{t.email}</span>
              <input type="email" name="email" required className={inputClass} />
            </label>
          </div>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-1.5">{t.subject}</span>
            <select name="subject" className={inputClass}>
              {t.subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-ink mb-1.5">{t.message}</span>
            <textarea name="message" rows={6} required className={inputClass} />
          </label>
          <button
            type="submit"
            className="bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-dark transition-colors"
          >
            {t.send}
          </button>
          {submitted && <p className="text-sm text-amber-700 dark:text-amber-400">{t.notConnected}</p>}
        </form>
      </Section>

      <Section heading={t.otherHeading} alt>
        <Placeholder>{t.other}</Placeholder>
      </Section>
    </>
  );
}
