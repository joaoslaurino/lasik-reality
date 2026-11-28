/**
 * Behind-the-scenes register of every factual claim on the site. NOT shown on the site.
 *
 * Workflow before launch:
 *  1. Add each claim the site makes (one entry per fact, in both languages if they differ).
 *  2. Link it to sources in src/data/sources.ts.
 *  3. After checking the source, set status "verified" and verifiedOn.
 * Run `npm run sources` for a report (`npm run sources -- --strict` fails if anything is unverified).
 *
 * Keep this file free of imports so the report script can load it directly with Node.
 */
export type ClaimStatus =
  /** No source linked yet. */
  | "needs-source"
  /** Source linked but not yet checked against the text. */
  | "unverified"
  /** Checked: the source supports the text as written. */
  | "verified"
  /** Sources disagree or the text overstates them — rewrite before launch. */
  | "disputed";

export type Claim = {
  id: string;
  /** Where the claim appears (file → key), so it can be found and fixed. */
  where: string;
  /** The claim, as stated on the site. */
  text: string;
  /** Ids from src/data/sources.ts. */
  sources: string[];
  status: ClaimStatus;
  /** YYYY-MM-DD */
  verifiedOn?: string;
  notes?: string;
};

export const claims: Claim[] = [
  // ---- Homepage: "What is LASIK?" ----
  {
    id: "lasik-definition",
    where: "src/app/[lang]/page.tsx → what.body",
    text: "LASIK is a refractive surgery that uses an excimer laser to reshape the cornea and correct myopia, hyperopia and astigmatism.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "stat-procedures-us",
    where: "src/app/[lang]/page.tsx → what.stats[0]",
    text: "700,000+ LASIK procedures per year in the US alone.",
    sources: [],
    status: "needs-source",
    notes: "Check the year the figure refers to; numbers vary by year and source.",
  },
  {
    id: "stat-persistent-symptoms",
    where: "src/app/[lang]/page.tsx → what.stats[1]",
    text: "EN: ~20% of patients report persistent symptoms. PT: ~5% of patients report significant complications.",
    sources: [],
    status: "disputed",
    notes: "The English and Portuguese versions state DIFFERENT numbers and different things. Pick one sourced figure and use it in both languages.",
  },
  {
    id: "stat-tissue-permanent",
    where: "src/app/[lang]/page.tsx → what.stats[2]",
    text: "Corneal tissue removal is permanent / irreversible.",
    sources: [],
    status: "needs-source",
  },

  // ---- Homepage: risk cards ----
  {
    id: "risk-halos-driving",
    where: "src/app/[lang]/page.tsx → risks.cards[0]",
    text: "Halos and starbursts around lights at night can make driving dangerous.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "risk-dry-eye-nerves",
    where: "src/app/[lang]/page.tsx → risks.cards[1]",
    text: "Severed corneal nerves reduce tear production, causing chronic dryness and pain.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "risk-regression",
    where: "src/app/[lang]/page.tsx → risks.cards[2]",
    text: "Vision correction can fade over time, requiring glasses again or an enhancement surgery.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "risk-hoa-uncorrectable",
    where: "src/app/[lang]/page.tsx → risks.cards[3]",
    text: "Higher-order aberrations cannot be corrected by standard glasses or contacts.",
    sources: [],
    status: "needs-source",
    notes: "Check wording: some aberrations may be partly correctable with specialty lenses (e.g. scleral lenses).",
  },
  {
    id: "risk-ectasia",
    where: "src/app/[lang]/page.tsx → risks.cards[4]",
    text: "Corneal ectasia is a progressive thinning and bulging of the cornea that can threaten vision.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "risk-neuropathy-pain",
    where: "src/app/[lang]/page.tsx → risks.cards[5]",
    text: "Some patients develop corneal neuropathy, with chronic eye pain and no visible cause.",
    sources: [],
    status: "needs-source",
  },
  {
    id: "surgeons-dont-show",
    where: "src/app/[lang]/page.tsx → aberrations.body",
    text: "Many surgeons do not share images of visual aberrations during pre-operative consultations.",
    sources: [],
    status: "needs-source",
    notes: "Hard to source as a general statement; consider rephrasing as personal experience.",
  },

  // ---- About page ----
  {
    id: "lasik-works-for-many",
    where: "src/app/[lang]/about/page.tsx → principles[2]",
    text: "LASIK works well for many people.",
    sources: [],
    status: "needs-source",
  },
];
