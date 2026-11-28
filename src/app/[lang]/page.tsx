"use client";

import Link from "@/components/LangLink";
import { useLang } from "@/contexts/LanguageContext";
import { complications } from "@/data/complications";
import { ComplicationIcon } from "@/components/Icons";
import NightVisionSimulator from "@/components/NightVisionSimulator";
import SurgeonQuestions from "@/components/SurgeonQuestions";
import Faq from "@/components/Faq";
import { RichText } from "@/components/Term";
import Reveal from "@/components/Reveal";

const content = {
  en: {
    hero: {
      title: "LASIK Reality",
      subtitle:
        "What surgeons don't always tell you before you go under the laser.",
      cta: "Read My Story",
      cta2: "See the Risks",
      scroll: "Scroll",
    },
    quote: {
      text: "[A short, striking sentence from your story goes here.]",
      author: "[Your name or initials]",
    },
    what: {
      heading: "What is LASIK?",
      body: "LASIK (Laser-Assisted In Situ Keratomileusis) is a [[refractive-surgery|refractive surgery]] that uses an [[excimer-laser|excimer laser]] to reshape the [[cornea]] and correct vision problems such as [[myopia]], [[hyperopia]] and [[astigmatism]]. It is marketed as a quick, painless procedure with a fast recovery — but the full picture is more complex.",
      stats: [
        { value: "700 000+", label: "procedures per year in the US alone" },
        { value: "~20%", label: "of patients report persistent symptoms" },
        { value: "Permanent", label: "corneal tissue removal — irreversible" },
      ],
    },
    risks: {
      heading: "Risks Nobody Talks About",
      cards: [
        {
          title: "Halos & Starbursts",
          body: "Rings and spikes of light around sources at night, making driving dangerous.",
        },
        {
          title: "Dry Eye Syndrome",
          body: "Severed corneal nerves reduce tear production, causing chronic dryness and pain.",
        },
        {
          title: "Regression",
          body: "Vision correction can fade over time, requiring glasses again or an enhancement surgery.",
        },
        {
          title: "Higher-Order Aberrations",
          body: "Distortions in vision quality that cannot be corrected by standard glasses or contacts.",
        },
        {
          title: "Corneal Ectasia",
          body: "Progressive thinning and bulging of the cornea — a serious, vision-threatening complication.",
        },
        {
          title: "Persistent Pain",
          body: "Some patients develop corneal neuropathy, resulting in chronic eye pain with no visible cause.",
        },
      ],
    },
    aberrations: {
      heading: "What Patients See After LASIK",
      body: "These simulations show common visual disturbances reported after LASIK surgery. Many surgeons do not share these images during pre-operative consultations.",
    },
    story: {
      heading: "My Experience",
      body: "I was never warned about most of what you will find on this site. This is my attempt to document the reality of life after LASIK, so others can make a truly informed decision before it is too late.",
      cta: "Read My Full Story",
    },
  },
  pt: {
    hero: {
      title: "LASIK Reality",
      subtitle:
        "O que os cirurgiões nem sempre te contam antes de você ir para o laser.",
      cta: "Ler Minha História",
      cta2: "Ver os Riscos",
      scroll: "Role",
    },
    quote: {
      text: "[Uma frase curta e marcante da sua história entra aqui.]",
      author: "[Seu nome ou iniciais]",
    },
    what: {
      heading: "O que é o LASIK?",
      body: "O LASIK (Ceratomileuse In Situ Assistida por Laser) é uma [[refractive-surgery|cirurgia refrativa]] que usa um [[excimer-laser|laser excimer]] para remodelar a [[cornea|córnea]] e corrigir problemas de visão como [[myopia|miopia]], [[hyperopia|hipermetropia]] e [[astigmatism|astigmatismo]]. É comercializado como um procedimento rápido, indolor e com recuperação rápida — mas a realidade é mais complexa.",
      stats: [
        { value: "700 000+", label: "procedimentos por ano só nos EUA" },
        { value: "~5%", label: "dos pacientes relatam complicações significativas" },
        { value: "Permanente", label: "remoção de tecido corneal — irreversível" },
      ],
    },
    risks: {
      heading: "Riscos que Ninguém Comenta",
      cards: [
        {
          title: "Halos e Raios de Luz",
          body: "Anéis e raios de luz em torno de fontes luminosas à noite, tornando a condução perigosa.",
        },
        {
          title: "Síndrome do Olho Seco",
          body: "Os nervos corneais cortados reduzem a produção de lágrimas, causando ressecamento e dor crônicos.",
        },
        {
          title: "Regressão",
          body: "A correção visual pode diminuir com o tempo, exigindo óculos novamente ou uma cirurgia adicional.",
        },
        {
          title: "Aberrações de Alta Ordem",
          body: "Distorções na qualidade visual que não podem ser corrigidas por óculos ou lentes de contato comuns.",
        },
        {
          title: "Ectasia Corneana",
          body: "Afinamento e abaulamento progressivos da córnea — uma complicação grave que ameaça a visão.",
        },
        {
          title: "Dor Persistente",
          body: "Alguns pacientes desenvolvem neuropatia corneal, resultando em dor ocular crônica sem causa visível.",
        },
      ],
    },
    aberrations: {
      heading: "O que os Pacientes Veem Após o LASIK",
      body: "Estas simulações mostram distúrbios visuais comuns relatados após a cirurgia LASIK. Muitos cirurgiões não mostram essas imagens durante as consultas pré-operatórias.",
    },
    story: {
      heading: "Minha Experiência",
      body: "Nunca fui avisado sobre a maior parte do que você encontrará neste site. Esta é minha tentativa de documentar a realidade da vida após o LASIK, para que outros possam tomar uma decisão verdadeiramente informada antes que seja tarde demais.",
      cta: "Ler Minha História Completa",
    },
  },
};

export default function Home() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <div className="flex flex-col">

      {/* Hero — night scene with blurred lights (placeholder until a real photo is chosen) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#060d18] via-[#0d1d33] to-[#1a3a5c] dark:to-page text-white dark:text-ink">
        <div aria-hidden="true" className="absolute inset-0">
          {heroLights.map((l, i) => (
            <span
              key={i}
              className="hero-light"
              style={{
                left: l.x,
                top: l.y,
                width: l.size,
                height: l.size,
                background: l.color,
                animationDelay: `${i * 0.7}s`,
              }}
            />
          ))}
        </div>
        <div className="relative max-w-4xl mx-auto px-6 min-h-[78vh] flex flex-col items-center justify-center text-center py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200 mb-6">{t.hero.title}</p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight mb-10 max-w-3xl">
            {t.hero.subtitle}
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/my-story"
              className="bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors dark:bg-blue-100 dark:hover:bg-white"
            >
              {t.hero.cta}
            </Link>
            <a
              href="#risks"
              className="border-2 border-white/60 text-white font-semibold px-8 py-3 rounded-lg hover:bg-surface/10 transition-colors"
            >
              {t.hero.cta2}
            </a>
          </div>
          <span className="absolute bottom-6 text-xs uppercase tracking-widest text-blue-200/70 animate-bounce">
            {t.hero.scroll} ↓
          </span>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-20">
        <Reveal className="max-w-3xl mx-auto px-6 text-center">
          <span aria-hidden="true" className="block font-heading text-7xl leading-none text-brand-ink/25">“</span>
          <blockquote className="text-2xl sm:text-3xl italic text-ink leading-snug -mt-4">
            {t.quote.text}
          </blockquote>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-subtle">— {t.quote.author}</p>
        </Reveal>
      </section>

      {/* What is LASIK */}
      <section className="bg-surface/60 py-16">
        <Reveal className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-ink mb-4">{t.what.heading}</h2>
          <p className="text-lg text-muted leading-relaxed mb-10">
            <RichText text={t.what.body} />
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.what.stats.map((s) => (
              <div key={s.label} className="bg-brand text-white rounded-xl p-6 text-center">
                <div className="font-heading text-3xl font-bold mb-1">{s.value}</div>
                <div className="text-sm text-blue-200">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Risks */}
      <section id="risks" className="py-16 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl font-bold text-ink mb-8">{t.risks.heading}</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.risks.cards.map((c, i) => {
              const id = complications[i].id;
              return (
                <Reveal key={id} delay={(i % 2) * 120}>
                  <Link
                    href={`/complications#${id}`}
                    className="group block h-full bg-surface/80 rounded-xl p-6 border border-line hover:border-brand-ink/40 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <span className="inline-flex w-11 h-11 rounded-xl bg-brand-ink/10 text-brand-ink items-center justify-center mb-4 group-hover:bg-brand group-hover:text-white transition-colors">
                      <ComplicationIcon id={id} />
                    </span>
                    <h3 className="text-lg font-semibold text-ink mb-2">{c.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{c.body}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Aberrations */}
      <section className="bg-surface/60 py-16">
        <Reveal className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-ink mb-4">{t.aberrations.heading}</h2>
          <p className="text-lg text-muted leading-relaxed mb-8">{t.aberrations.body}</p>
          <NightVisionSimulator />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <Reveal className="max-w-3xl mx-auto px-6">
          <Faq limit={4} />
        </Reveal>
      </section>

      {/* Questions to ask your surgeon */}
      <section className="bg-surface/60 py-16">
        <Reveal className="max-w-3xl mx-auto px-6">
          <SurgeonQuestions />
        </Reveal>
      </section>

      {/* My Experience teaser */}
      <section className="py-16">
        <Reveal className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-ink mb-4">{t.story.heading}</h2>
          <p className="text-lg text-muted leading-relaxed mb-6">{t.story.body}</p>
          <Link
            href="/my-story"
            className="inline-block border-2 border-brand-ink text-brand-ink font-semibold px-8 py-3 rounded-lg hover:bg-brand hover:text-white transition-colors"
          >
            {t.story.cta}
          </Link>
        </Reveal>
      </section>

    </div>
  );
}

/** Blurred "city lights" for the hero background. */
const heroLights = [
  { x: "8%", y: "62%", size: 90, color: "rgba(255,190,90,0.55)" },
  { x: "18%", y: "70%", size: 50, color: "rgba(255,255,255,0.45)" },
  { x: "30%", y: "58%", size: 70, color: "rgba(255,80,70,0.45)" },
  { x: "46%", y: "74%", size: 40, color: "rgba(255,210,140,0.5)" },
  { x: "60%", y: "60%", size: 110, color: "rgba(255,200,110,0.4)" },
  { x: "74%", y: "72%", size: 55, color: "rgba(255,70,60,0.45)" },
  { x: "86%", y: "56%", size: 80, color: "rgba(255,255,255,0.35)" },
  { x: "92%", y: "76%", size: 45, color: "rgba(255,180,80,0.5)" },
  { x: "12%", y: "20%", size: 30, color: "rgba(180,210,255,0.35)" },
  { x: "80%", y: "18%", size: 36, color: "rgba(180,210,255,0.3)" },
];
