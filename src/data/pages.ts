import type { Language } from "@/i18n";

/**
 * Single registry of the site's pages. Drives the navbar, footer, per-page <title>/description
 * (src/lib/metadata.ts) and the sitemap (src/app/sitemap.ts).
 * Adding a page: add it here, then add it to a nav group below if it should appear in the menu.
 */
export type PageInfo = {
  href: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
};

export const pages = {
  home: {
    href: "/",
    title: { en: "Home", pt: "Início" },
    description: {
      en: "What surgeons don't always tell you before you go under the laser: the risks and long-term complications of LASIK.",
      pt: "O que os cirurgiões nem sempre te contam antes de você ir para o laser: os riscos e as complicações de longo prazo do LASIK.",
    },
  },
  "my-story": {
    href: "/my-story",
    title: { en: "My Story", pt: "Minha História" },
    description: {
      en: "A personal account of what happened before, during and after LASIK surgery.",
      pt: "Um relato pessoal do que aconteceu antes, durante e depois da cirurgia LASIK.",
    },
  },
  stories: {
    href: "/stories",
    title: { en: "Patient Stories", pt: "Outros Pacientes" },
    description: {
      en: "Experiences shared by other people living with LASIK complications.",
      pt: "Experiências compartilhadas por outras pessoas que convivem com complicações do LASIK.",
    },
  },
  complications: {
    href: "/complications",
    title: { en: "Complications", pt: "Complicações" },
    description: {
      en: "The complications that can follow LASIK, what they feel like and how common they are.",
      pt: "As complicações que podem surgir após o LASIK, como elas se manifestam e com que frequência ocorrem.",
    },
  },
  treatments: {
    href: "/treatments",
    title: { en: "Treatments", pt: "Tratamentos" },
    description: {
      en: "Treatment options for each LASIK complication.",
      pt: "Opções de tratamento para cada complicação do LASIK.",
    },
  },
  images: {
    href: "/images",
    title: { en: "Images", pt: "Imagens" },
    description: {
      en: "Simulations and real records of how vision can change after LASIK.",
      pt: "Simulações e registros reais de como a visão pode mudar após o LASIK.",
    },
  },
  glossary: {
    href: "/glossary",
    title: { en: "Glossary", pt: "Glossário" },
    description: {
      en: "Plain-language explanations of the medical terms used on this site.",
      pt: "Explicações em linguagem simples dos termos médicos usados neste site.",
    },
  },
  faq: {
    href: "/faq",
    title: { en: "FAQ", pt: "Perguntas Frequentes" },
    description: {
      en: "Answers to common questions about LASIK risks and complications.",
      pt: "Respostas para dúvidas comuns sobre os riscos e as complicações do LASIK.",
    },
  },
  links: {
    href: "/links",
    title: { en: "Links", pt: "Links" },
    description: {
      en: "Official sources, patient communities and research about LASIK.",
      pt: "Fontes oficiais, comunidades de pacientes e pesquisas sobre o LASIK.",
    },
  },
  about: {
    href: "/about",
    title: { en: "About", pt: "Sobre" },
    description: {
      en: "Who is behind LASIK Reality and why this site exists.",
      pt: "Quem está por trás do LASIK Reality e por que este site existe.",
    },
  },
  contact: {
    href: "/contact",
    title: { en: "Contact", pt: "Contato" },
    description: {
      en: "Share your story, ask a question or report an error.",
      pt: "Compartilhe sua história, tire uma dúvida ou aponte um erro.",
    },
  },
} satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof pages;

/** Navbar structure: dropdown groups and direct links. */
export type NavItem =
  | { type: "link"; page: PageKey }
  | { type: "group"; id: string; label: Record<Language, string>; pages: PageKey[] };

export const nav: NavItem[] = [
  {
    type: "group",
    id: "learn",
    label: { en: "Learn", pt: "Entenda" },
    pages: ["complications", "treatments", "images", "glossary"],
  },
  {
    type: "group",
    id: "stories",
    label: { en: "Stories", pt: "Histórias" },
    pages: ["my-story", "stories"],
  },
  {
    type: "group",
    id: "resources",
    label: { en: "Resources", pt: "Recursos" },
    pages: ["faq", "links"],
  },
  { type: "link", page: "about" },
  { type: "link", page: "contact" },
];
