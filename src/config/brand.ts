import type { BrandConfig } from "@/types/brand";

/**
 * ===== CONFIGURAÇÃO DO CLIENTE =====
 * Para criar o manual de outro cliente, duplique este arquivo,
 * troque os valores e as imagens em /public. Nenhum componente muda.
 */
export const brand: BrandConfig = {
  name: "wl studio",
  handle: "wlstudio__",
  instagramUrl: "https://instagram.com/wlstudio__",

  heroTitle: ["Manual", "da Marca"],
  heroText:
    "Este é o Manual de Marca da WL Studio: logo, cores, tipografia, posts e assets reunidos num só lugar para manter cada peça consistente.",
  introHeadline: "Uma marca forte é reconhecida em qualquer lugar.",
  introHeadlineMuted:
    "Este manual guia o uso do logo, da paleta, da tipografia e das aplicações reais da WL Studio, do feed ao site.",

  intro: {
    title: "Toda marca começa com uma história",
    about:
      "A WL Studio é um estúdio de design que cria identidades, conteúdos e sites para marcas que querem ser lembradas. Unimos estratégia e estética para transformar negócios em marcas fortes.",
    mission: "Criar marcas visualmente marcantes que geram conexão real com o público.",
    vision: "Ser referência em design estratégico para pequenos e médios negócios.",
    values: "Autenticidade, cuidado nos detalhes, proximidade com o cliente e criatividade com propósito.",
    personality: ["Criativa", "Ousada", "Próxima", "Estratégica"],
  },

  logo: {
    symbol: "/brand/mascote.png",
    title: "O símbolo central da marca",
    about:
      "O logo da WL Studio une o mascote, que traz personalidade e irreverência, ao nome em tipografia limpa. Juntos, mostram um estúdio criativo, próximo e confiável.",
    protection: "metade da altura do símbolo",
    minSize: "Mín. 24px",
    wordmark: "/brand/escrita.png",
    wordmarkFont: "Gliker",
    full: [
      { src: "/brand/logo-claro.png", label: "Versão principal · fundo claro" },
      { src: "/brand/logo-roxo.png", label: "Versão fundo roxo" },
    ],
    symbols: [
      { src: "/brand/simb-roxo-offwhite.png", label: "Roxo · off-white" },
      { src: "/brand/simb-roxo-preto.png", label: "Roxo · preto" },
      { src: "/brand/simb-amarelo-roxo.png", label: "Amarelo · roxo" },
      { src: "/brand/simb-amarelo-preto.png", label: "Amarelo · preto" },
    ],
  },

  colors: {
    title: "A cor dá vida à marca",
    about:
      "A paleta da WL Studio nasce do mascote: o roxo profundo é a base da marca, o amarelo traz energia e destaque, e o off-white dá respiro e leitura. O preto entra como apoio para contraste.",
    primary: [
      { name: "Roxo WL", hex: "#4A3268", role: "Cor principal", usage: 50 },
      { name: "Amarelo WL", hex: "#FED234", role: "Destaques e mascote", usage: 20 },
      { name: "Off-white", hex: "#FFFFF0", role: "Fundos e textos claros", usage: 25 },
    ],
    support: [{ name: "Preto", hex: "#000000", role: "Fundos e contraste", usage: 5 }],
    combos: [
      ["#4A3268", "#FFFFF0"],
      ["#000000", "#FED234"],
      ["#4A3268", "#FED234"],
      ["#FFFFF0", "#4A3268"],
      ["#FED234", "#4A3268"],
      ["#000000", "#FFFFF0"],
    ],
  },

  typography: {
    title: "A tipografia é a voz da marca",
    about:
      "Três fontes formam a voz da WL Studio: a Gliker, arredondada e marcante, para títulos; a League Spartan, firme e geométrica, para subtítulos; e a Nomina, leve e elegante, para textos.",
    fonts: [
      { role: "Títulos", name: "Gliker", family: "var(--font-gliker)", weights: [400], dark: true, previewWith: "Bagel Fat One" },
      { role: "Subtítulos", name: "League Spartan", family: "var(--font-spartan)", weights: [600, 700] },
      { role: "Textos", name: "Nomina", family: "var(--font-nomina)", weights: [300, 400], previewWith: "Raleway" },
    ],
    scale: [
      { name: "Título 1", font: 0, size: 96, weight: 400, sample: "Manual da Marca" },
      { name: "Título 2", font: 0, size: 56, weight: 400, sample: "Identidade visual" },
      { name: "Subtítulo", font: 1, size: 32, weight: 700, sample: "Uma marca forte é reconhecida" },
      { name: "Texto", font: 2, size: 18, weight: 400, sample: "Use este tamanho para parágrafos e descrições longas." },
      { name: "Legenda", font: 2, size: 14, weight: 300, sample: "Legendas, notas e informações de apoio" },
    ],
  },

  posts: {
    title: "Os posts levam a marca para o feed",
    about:
      "Cada post segue a mesma linguagem: títulos fortes, poucas palavras, cores da paleta e o mascote como assinatura. Assim o feed fica reconhecível mesmo de longe.",
    items: [
      { kind: "image", title: "Confiável", src: "/posts/capa-confiavel.jpg" },
      { kind: "image", title: "Sanidade", src: "/posts/capa-sanidade.jpg" },
      { kind: "video", title: "Laboratório", src: "/posts/capa-laboratorio.mp4" },
      { kind: "video", title: "Design barato sai caro", src: "/posts/capa-caro.mp4" },
      { kind: "text", title: "Logo ≠ marca", subtitle: "Entenda a diferença", background: "#FFFFF0" },
      { kind: "text", title: "Bastidores", subtitle: "Um dia no estúdio", background: "#4A3268" },
    ],
    formats: [
      { name: "Feed", size: "1080 × 1350", ratio: [80, 100] },
      { name: "Stories", size: "1080 × 1920", ratio: [62, 110] },
      { name: "Carrossel", size: "1080 × 1350 · até 10", ratio: [80, 100], multiple: true },
    ],
    rules: [
      "Título com no máximo 6 palavras, na fonte de títulos.",
      "Use só cores da paleta como fundo.",
      "Mascote ou logo sempre presente, como assinatura no rodapé.",
      "Margem mínima de 7% em todos os lados.",
    ],
  },

  assets: {
    title: "Os blocos que constroem a comunicação",
    about:
      "Aqui ficam todos os arquivos oficiais da marca, prontos para baixar. Use sempre estas versões para garantir qualidade e consistência.",
    items: [
      { name: "Logo completo", description: "Versões fundo claro e fundo roxo", format: "PNG", icon: "logo", href: "/brand/logo-claro.png" },
      { name: "Símbolo / Mascote", description: "Mascote isolado, fundo transparente", format: "PNG", icon: "logo", href: "/brand/mascote.png" },
      { name: "Paleta de cores", description: "Arquivo de cores para Figma e Adobe", format: "ASE · PDF", icon: "◐", href: "" },
      { name: "Fontes", description: "Gliker, League Spartan e Nomina", format: "OTF", icon: "Aa", href: "" },
      { name: "Templates de post", description: "Feed, stories e carrossel editáveis", format: "Figma · Canva", icon: "▦", href: "" },
      { name: "Manual em PDF", description: "Este manual completo para imprimir", format: "PDF", icon: "✎", href: "" },
    ],
    elements: ["✦", "◐", "✎", "▲", "●", "⚡"],
  },
};
