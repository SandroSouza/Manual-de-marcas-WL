import localFont from "next/font/local";

/**
 * Fontes servidas pelo próprio site (arquivos em src/fonts) (sem requisição ao Google no carregamento).
 * next/font gera @font-face otimizado, com preload e fallback ajustado.
 */

export const fontUi = localFont({
  variable: "--nf-ui",
  display: "swap",
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
  ],
});

export const fontDisplay = localFont({
  variable: "--nf-display",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/barlow-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-condensed-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
});

export const fontWordmark = localFont({
  variable: "--nf-wordmark",
  display: "swap",
  preload: false,
  src: [{ path: "../fonts/fredoka-latin-700-normal.woff2", weight: "700" }],
});

/** Prévia da Gliker (fonte oficial ainda não enviada). */
export const fontGliker = localFont({
  variable: "--font-gliker",
  display: "swap",
  preload: false,
  src: [{ path: "../fonts/bagel-fat-one-latin-400-normal.woff2", weight: "400" }],
});

export const fontSpartan = localFont({
  variable: "--font-spartan",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/league-spartan-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/league-spartan-latin-700-normal.woff2", weight: "700" },
  ],
});

/** Prévia da Nomina (fonte oficial ainda não enviada). */
export const fontNomina = localFont({
  variable: "--font-nomina",
  display: "swap",
  preload: false,
  src: [
    { path: "../fonts/raleway-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/raleway-latin-400-normal.woff2", weight: "400" },
  ],
});

export const fontVariables = [fontUi, fontDisplay, fontWordmark, fontGliker, fontSpartan, fontNomina]
  .map((f) => f.variable)
  .join(" ");
