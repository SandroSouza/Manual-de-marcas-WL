import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { BrandConfig } from "@/types/brand";
import { IntroArt, LogoArt, ColorsArt, TypographyArt, PostsArt, AssetsArt } from "@/features/home/arts";

export interface SectionDefinition {
  id: string;
  title: string;
  tagline: string;
  /** Título grande da tela, lido da configuração da marca. */
  heading: (brand: BrandConfig) => string;
  /** Ilustração do card na página inicial. */
  Art: ComponentType;
  /** Conteúdo da tela, carregado só quando aberta (code splitting). */
  Content: ComponentType;
}

const loading = () => <div className="h-[60vh]" aria-busy />;

/**
 * Aberto para extensão, fechado para modificação: para criar uma seção nova,
 * adicione um item aqui — menu, cards, rodapé e navegação se ajustam sozinhos.
 */
export const sections: SectionDefinition[] = [
  {
    id: "introducao",
    title: "Introdução",
    tagline: "Toda marca começa com uma história.",
    heading: (b) => b.intro.title,
    Art: IntroArt,
    Content: dynamic(() => import("./intro/IntroSection"), { loading }),
  },
  {
    id: "logo",
    title: "Logo",
    tagline: "O símbolo central da marca.",
    heading: (b) => b.logo.title,
    Art: LogoArt,
    Content: dynamic(() => import("./logo/LogoSection"), { loading }),
  },
  {
    id: "cores",
    title: "Cores",
    tagline: "A cor dá vida à marca.",
    heading: (b) => b.colors.title,
    Art: ColorsArt,
    Content: dynamic(() => import("./colors/ColorsSection"), { loading }),
  },
  {
    id: "tipografia",
    title: "Tipografia",
    tagline: "A tipografia é a voz da marca.",
    heading: (b) => b.typography.title,
    Art: TypographyArt,
    Content: dynamic(() => import("./typography/TypographySection"), { loading }),
  },
  {
    id: "posts",
    title: "Posts",
    tagline: "Os posts levam a marca para o feed.",
    heading: (b) => b.posts.title,
    Art: PostsArt,
    Content: dynamic(() => import("./posts/PostsSection"), { loading }),
  },
  {
    id: "assets",
    title: "Assets",
    tagline: "Os blocos que constroem a comunicação.",
    heading: (b) => b.assets.title,
    Art: AssetsArt,
    Content: dynamic(() => import("./assets/AssetsSection"), { loading }),
  },
];

export const sectionNumber = (index: number) => `(${String(index + 1).padStart(2, "0")})`;
export const cardAnchor = (id: string) => `card-${id}`;
