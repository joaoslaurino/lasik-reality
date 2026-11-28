/**
 * Behind-the-scenes source catalogue. NOT shown on the site.
 * Every factual claim (src/data/claims.ts) must point to one or more of these ids.
 * Run `npm run sources` to see which claims still need sources or verification.
 *
 * Keep this file free of imports so the report script can load it directly with Node.
 */
export type SourceType = "study" | "review" | "agency" | "guideline" | "article" | "book" | "patient-community" | "other";

export type Source = {
  title: string;
  type: SourceType;
  /** e.g. "Smith J, Lee K" */
  authors?: string;
  /** Journal, agency or publisher. */
  publisher?: string;
  year?: number;
  url?: string;
  /** DOI or PubMed id, when available. */
  doi?: string;
  /** Date you last opened/checked the source (YYYY-MM-DD). */
  accessed?: string;
  /** What exactly the source supports, page/table numbers, caveats. */
  notes?: string;
};

export const sources: Record<string, Source> = {
  // Example — replace with real entries:
  // "fda-lasik-risks": {
  //   title: "What are the risks and how can I find the right doctor for me?",
  //   type: "agency",
  //   publisher: "U.S. Food and Drug Administration",
  //   url: "https://…",
  //   accessed: "2026-12-01",
  //   notes: "Lists dry eye, glare/halos and other risks.",
  // },
};
