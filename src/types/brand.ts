/**
 * Contrato de dados do manual. Cada cliente novo é só um novo objeto
 * BrandConfig — os componentes dependem deste tipo, nunca de valores fixos.
 */

export type Hex = `#${string}`;

export interface MediaItem {
  src: string;
  label: string;
}

export interface Swatch {
  name: string;
  hex: Hex;
  role: string;
  /** Porcentagem média de uso nas peças (0 = não aparece na barra). */
  usage: number;
}

export interface FontSpec {
  role: string;
  /** Nome oficial da fonte da marca. */
  name: string;
  /** Valor CSS de font-family (normalmente uma variável de next/font). */
  family: string;
  /** Arquivo da fonte enviado pelo painel (.woff2/.woff/.ttf/.otf). */
  file?: string;
  weights: number[];
  italic?: boolean;
  dark?: boolean;
  /** Quando a fonte oficial não está disponível, nome da fonte usada na prévia. */
  previewWith?: string;
}

export interface TypeScaleStep {
  name: string;
  font: number;
  size: number;
  weight: number;
  sample: string;
}

interface PostBase {
  title: string;
}
export interface TextPost extends PostBase {
  kind: "text";
  subtitle: string;
  background: Hex;
}
export interface ImagePost extends PostBase {
  kind: "image";
  src: string;
}
export interface VideoPost extends PostBase {
  kind: "video";
  src: string;
  poster?: string;
}
export type Post = TextPost | ImagePost | VideoPost;

export interface PostFormat {
  name: string;
  size: string;
  ratio: [number, number];
  multiple?: boolean;
}

export interface AssetItem {
  name: string;
  description: string;
  format: string;
  icon: string | "logo";
  /** Link de download. Vazio = "Em breve". */
  href: string;
}

export interface BrandConfig {
  /** true nos manuais de clientes (esconde chamadas da WL). Definido pelo site, não pelo painel. */
  client?: boolean;
  name: string;
  handle: string;
  instagramUrl: string;
  heroTitle: [string, string];
  heroText: string;
  introHeadline: string;
  introHeadlineMuted: string;
  intro: {
    title: string;
    about: string;
    mission: string;
    vision: string;
    values: string;
    personality: string[];
  };
  logo: {
    symbol: string;
    title: string;
    about: string;
    protection: string;
    minSize: string;
    wordmark: string;
    wordmarkFont: string;
    full: MediaItem[];
    symbols: MediaItem[];
  };
  /** Tema automático: nomes das fontes (de typography.fonts) usadas no site. */
  theme?: { titleFont?: string; textFont?: string };
  colors: {
    title: string;
    about: string;
    primary: Swatch[];
    support: Swatch[];
    combos: [Hex, Hex][];
  };
  typography: {
    title: string;
    about: string;
    fonts: FontSpec[];
    scale: TypeScaleStep[];
  };
  posts: {
    title: string;
    about: string;
    items: Post[];
    formats: PostFormat[];
    rules: string[];
  };
  assets: {
    title: string;
    about: string;
    items: AssetItem[];
    elements: string[];
  };
}
