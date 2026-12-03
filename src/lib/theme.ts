import type { BrandConfig, FontSpec } from "@/types/brand";

type Rgb = [number, number, number];
const HEX = /^#?([0-9a-f]{6})$/i;

function rgb(hex: string): Rgb | null {
  const m = HEX.exec(hex?.trim() ?? "");
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const toHex = (c: Rgb) => "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as Rgb;
const lum = ([r, g, b]: Rgb) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const sat = ([r, g, b]: Rgb) => Math.max(r, g, b) - Math.min(r, g, b);

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];

/** Ajusta a luminosidade até ficar perto do alvo, preservando o tom. */
function toward(c: Rgb, alvo: number): Rgb {
  let out = c;
  for (let i = 0; i < 12 && Math.abs(lum(out) - alvo) > 0.03; i++)
    out = lum(out) > alvo ? mix(out, BLACK, 0.15) : mix(out, WHITE, 0.15);
  return out;
}

/** Variáveis CSS do tema geradas a partir das cores principais do cliente. */
export function themeVars(brand: BrandConfig): Record<string, string> {
  const cores = (brand.colors?.primary ?? []).map((s) => rgb(s.hex)).filter(Boolean) as Rgb[];
  if (!cores.length) return {};
  // Respeita a ordem do painel: a 1ª cor com tom (nem branca, nem cinza) é a principal; a próxima é a de destaque.
  const comTom = cores.filter((c) => lum(c) < 0.9 && sat(c) > 30);
  const base = comTom[0] ?? cores[0];
  const segunda = comTom[1] ?? mix(base, WHITE, 0.6);
  const clara = cores.find((c) => lum(c) > 0.9) ?? [255, 255, 240];

  const profunda = toward(base, 0.18);
  const destaque = lum(base) >= 0.25 && lum(base) <= 0.65 ? base : toward(base, 0.4);
  return {
    "--color-brand-purple": toHex(profunda),
    "--color-accent": toHex(destaque),
    "--color-brand-yellow": toHex(segunda),
    "--color-brand-ivory": toHex(clara),
    "--color-hero": toHex(mix(profunda, BLACK, 0.85)),
    "--color-hero-1": toHex(toward(base, 0.25)),
    "--color-hero-2": toHex(toward(base, 0.1)),
    "--color-soft-1": toHex(mix(destaque, WHITE, 0.6)),
    "--color-soft-2": toHex(mix(segunda, WHITE, 0.55)),
    "--color-soft-3": toHex(mix(destaque, WHITE, 0.75)),
  };
}

const FORMATO: Record<string, string> = { woff2: "woff2", woff: "woff", ttf: "truetype", otf: "opentype" };
const familia = (i: number) => `mf-${i}`;

/** @font-face das fontes enviadas + fontes com a família trocada para o arquivo. */
export function themeFonts(brand: BrandConfig) {
  const lista: FontSpec[] = brand.typography?.fonts ?? [];
  let css = "";
  const fonts = lista.map((f, i) => {
    if (!f?.file) return f;
    const ext = f.file.split("?")[0].split(".").pop()?.toLowerCase() ?? "";
    const url = JSON.stringify(f.file);
    css += `@font-face{font-family:"${familia(i)}";src:url(${url})${FORMATO[ext] ? ` format("${FORMATO[ext]}")` : ""};font-weight:100 900;font-display:swap}`;
    return { ...f, family: `"${familia(i)}", sans-serif` };
  });
  const achar = (nome?: string) => (nome ? fonts.find((f) => f?.name === nome) : undefined);
  const vars: Record<string, string> = {};
  const titulo = achar(brand.theme?.titleFont);
  const texto = achar(brand.theme?.textFont);
  if (titulo) vars["--font-display"] = titulo.family;
  if (texto) vars["--font-sans"] = texto.family;
  return { css, vars, fonts };
}
