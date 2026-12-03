"use client";

import { BrandMark } from "@/components/ui/BrandMark";
import { sections } from "@/features/sections/registry";
import { useSectionNavigator } from "@/features/sections/SectionNavigator";
import { useBrand } from "@/providers/BrandProvider";
import { usePathname } from "next/navigation";

/** Ordena os itens em duas colunas: 1-3 à esquerda, 4-6 à direita. */
const columnOrder = <T,>(items: T[]) => {
  const half = Math.ceil(items.length / 2);
  return items.slice(0, half).flatMap((item, i) => (items[i + half] ? [item, items[i + half]] : [item]));
};

export function Footer() {
  const { instagramUrl } = useBrand();
  const navigator = useSectionNavigator();
  const ordered = columnOrder(sections);
  const caminho = usePathname();
  const pdf = `${!caminho || caminho === "/" ? "/wl-studio" : caminho.replace(/\/$/, "")}/pdf`;

  return (
    <footer className="relative mt-3 grid w-full gap-8 overflow-hidden rounded-t-card bg-ink px-4 pt-14 pb-[120px] text-white md:grid-cols-[1fr_2fr] md:gap-10 md:px-10 md:pt-[120px] md:pb-[140px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[55%] left-1/2 h-[90%] w-4/5 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_80%,transparent),color-mix(in_srgb,var(--color-accent)_27%,transparent)_55%,transparent)] blur-[30px]"
      />
      <div className="relative">
        <BrandMark className="text-[22px] md:text-[26px]" />
        <p className="mt-3.5 text-sm text-white/60">Manual da Marca criado por WL Studio ®</p>
        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
        >
          Baixar PDF ↓
        </a>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="mt-6 flex size-12 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20 md:mt-10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
          </svg>
        </a>
      </div>
      <ul className="relative grid grid-cols-2 border-t border-white/10">
        {ordered.map((s) => (
          <li key={s.id} className="border-b border-white/10">
            <button
              onClick={() => navigator.open(s.id)}
              className="flex w-full flex-wrap items-center gap-2 py-[18px] text-left text-sm font-medium transition-opacity hover:opacity-70 md:gap-4 md:py-6 md:text-base"
            >
              {s.title}
            </button>
          </li>
        ))}
      </ul>
    </footer>
  );
}
