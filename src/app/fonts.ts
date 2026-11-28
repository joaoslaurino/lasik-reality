import { Geist, Fraunces, Playfair_Display, Lora, Source_Serif_4, Source_Sans_3, Inter } from "next/font/google";

// TEMPORARY: several fonts are loaded so they can be compared with the FontTester.
// Once a pairing is chosen, delete the unused fonts here and in globals.css.

export const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
export const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
export const sourceSans = Source_Sans_3({ variable: "--font-source-sans", subsets: ["latin"] });
export const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
export const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });
export const lora = Lora({ variable: "--font-lora", subsets: ["latin"], style: ["normal", "italic"] });
export const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], style: ["normal", "italic"] });

export const fontVariables = [geist, inter, sourceSans, fraunces, playfair, lora, sourceSerif]
  .map((f) => f.variable)
  .join(" ");

/** Pairings offered in the FontTester (heading / body). Keys match html[data-font] in globals.css. */
export const fontPairings = [
  { key: "a", label: "Fraunces / Geist" },
  { key: "b", label: "Playfair Display / Inter" },
  { key: "c", label: "Lora / Source Sans 3" },
  { key: "d", label: "Source Serif 4 / Source Sans 3" },
  { key: "e", label: "Geist / Geist (sem serifa)" },
] as const;
