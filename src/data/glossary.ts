import type { Language } from "@/i18n";

/**
 * Glossary terms. Used by:
 *  - <Term> / <RichText>: inline tooltips. In any content string, write [[id]] or [[id|shown text]],
 *    e.g. "reshapes the [[cornea]] with an [[excimer-laser|excimer laser]]".
 *  - the /glossary page, which lists every term.
 * Definitions are placeholders — write and verify each one before hosting.
 */
export type GlossaryEntry = {
  term: Record<Language, string>;
  definition: Record<Language, string>;
};

const pending = { en: "[Definition to be written and verified]", pt: "[Definição a escrever e verificar]" };

export const glossary: Record<string, GlossaryEntry> = {
  cornea: { term: { en: "Cornea", pt: "Córnea" }, definition: pending },
  flap: { term: { en: "Corneal flap", pt: "Flap corneano" }, definition: pending },
  "excimer-laser": { term: { en: "Excimer laser", pt: "Laser excimer" }, definition: pending },
  "femtosecond-laser": { term: { en: "Femtosecond laser", pt: "Laser de femtossegundo" }, definition: pending },
  "refractive-surgery": { term: { en: "Refractive surgery", pt: "Cirurgia refrativa" }, definition: pending },
  myopia: { term: { en: "Myopia", pt: "Miopia" }, definition: pending },
  hyperopia: { term: { en: "Hyperopia", pt: "Hipermetropia" }, definition: pending },
  astigmatism: { term: { en: "Astigmatism", pt: "Astigmatismo" }, definition: pending },
  ectasia: { term: { en: "Corneal ectasia", pt: "Ectasia corneana" }, definition: pending },
  keratoconus: { term: { en: "Keratoconus", pt: "Ceratocone" }, definition: pending },
  hoa: { term: { en: "Higher-order aberrations", pt: "Aberrações de alta ordem" }, definition: pending },
  halos: { term: { en: "Halos", pt: "Halos" }, definition: pending },
  starbursts: { term: { en: "Starbursts", pt: "Starbursts (raios de luz)" }, definition: pending },
  ghosting: { term: { en: "Ghosting", pt: "Imagem fantasma (ghosting)" }, definition: pending },
  "dry-eye": { term: { en: "Dry eye syndrome", pt: "Síndrome do olho seco" }, definition: pending },
  neuropathy: { term: { en: "Corneal neuropathy", pt: "Neuropatia corneana" }, definition: pending },
  regression: { term: { en: "Regression", pt: "Regressão" }, definition: pending },
  topography: { term: { en: "Corneal topography", pt: "Topografia corneana" }, definition: pending },
  pachymetry: { term: { en: "Pachymetry", pt: "Paquimetria" }, definition: pending },
  oct: { term: { en: "OCT (optical coherence tomography)", pt: "OCT (tomografia de coerência óptica)" }, definition: pending },
  prk: { term: { en: "PRK", pt: "PRK" }, definition: pending },
  smile: { term: { en: "SMILE", pt: "SMILE" }, definition: pending },
};
