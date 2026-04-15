"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

const content = {
  en: {
    hero: {
      title: "LASIK Reality",
      subtitle:
        "What surgeons don't always tell you before you go under the laser.",
      cta: "Read My Story",
    },
    what: {
      heading: "What is LASIK?",
      body: "LASIK (Laser-Assisted In Situ Keratomileusis) is a refractive surgery that uses an excimer laser to reshape the cornea and correct vision problems such as myopia, hyperopia and astigmatism. It is marketed as a quick, painless procedure with a fast recovery — but the full picture is more complex.",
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
      placeholder: "Images coming soon — visual aberration simulations will be added here.",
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
    },
    what: {
      heading: "O que é o LASIK?",
      body: "O LASIK (Ceratomileuse In Situ Assistida por Laser) é uma cirurgia refrativa que usa um laser excimer para remodelar a córnea e corrigir problemas de visão como miopia, hipermetropia e astigmatismo. É comercializado como um procedimento rápido, indolor e com recuperação rápida — mas a realidade é mais complexa.",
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
      placeholder: "Imagens em breve — simulações de aberrações visuais serão adicionadas aqui.",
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

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-6">
          {t.hero.title}
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          {t.hero.subtitle}
        </p>
        <Link
          href="/my-story"
          className="inline-block bg-[#1a3a5c] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#14304d] transition-colors"
        >
          {t.hero.cta}
        </Link>
      </section>

      {/* What is LASIK */}
      <section className="bg-white/60 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.what.heading}</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-10">{t.what.body}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.what.stats.map((s) => (
              <div key={s.label} className="bg-[#1a3a5c] text-white rounded-xl p-6 text-center">
                <div className="text-3xl font-bold mb-1">{s.value}</div>
                <div className="text-sm text-blue-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risks */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t.risks.heading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.risks.cards.map((c) => (
              <div key={c.title} className="bg-white/70 rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{c.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Aberrations */}
      <section className="bg-white/60 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.aberrations.heading}</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">{t.aberrations.body}</p>
          {/* Image grid — replace divs with <Image> when ready */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="aspect-square bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-sm"
              >
                Image {n}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4">{t.aberrations.placeholder}</p>
        </div>
      </section>

      {/* My Experience teaser */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.story.heading}</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">{t.story.body}</p>
          <Link
            href="/my-story"
            className="inline-block border-2 border-[#1a3a5c] text-[#1a3a5c] font-semibold px-8 py-3 rounded-lg hover:bg-[#1a3a5c] hover:text-white transition-colors"
          >
            {t.story.cta}
          </Link>
        </div>
      </section>

    </div>
  );
}
