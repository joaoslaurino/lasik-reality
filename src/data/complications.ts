import type { Language } from "@/contexts/LanguageContext";

/**
 * Shared list of complications. `id` is used as the URL anchor
 * (/complications#dry-eye) and to link treatments to complications.
 * Content is a placeholder — every item must be verified before hosting.
 */
export const complications: { id: string; name: Record<Language, string> }[] = [
  { id: "halos", name: { en: "Halos & Starbursts", pt: "Halos e Raios de Luz" } },
  { id: "dry-eye", name: { en: "Dry Eye Syndrome", pt: "Síndrome do Olho Seco" } },
  { id: "regression", name: { en: "Regression", pt: "Regressão" } },
  { id: "hoa", name: { en: "Higher-Order Aberrations", pt: "Aberrações de Alta Ordem" } },
  { id: "ectasia", name: { en: "Corneal Ectasia", pt: "Ectasia Corneana" } },
  { id: "pain", name: { en: "Persistent Pain", pt: "Dor Persistente" } },
];
