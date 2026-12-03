"use client";

import { useState, type CSSProperties } from "react";
import { sections } from "@/features/sections/registry";
import { useSectionNavigator } from "@/features/sections/SectionNavigator";
import { useKey } from "@/hooks/useKey";
import { cn } from "@/lib/cn";

interface ContentMenuProps {
  open: boolean;
  onClose: () => void;
}

const STAGGER_S = 0.06;
const BASE_DELAY_S = 0.12;

/**
 * Menu "vidro com foco": painel de vidro roxo que cresce a partir do botão,
 * desfoca a página ao fundo e mantém nítido só o item sob o mouse.
 */
export function ContentMenu({ open, onClose }: ContentMenuProps) {
  const navigator = useSectionNavigator();
  const [hovered, setHovered] = useState<string | null>(null);
  useKey("Escape", onClose, open);

  return (
    <>
      {/* Fundo: desfoca a página e fecha ao clicar fora */}
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-[19] bg-black/10 backdrop-blur-[6px] transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <nav
        aria-label="Conteúdo do manual"
        onMouseLeave={() => setHovered(null)}
        className={cn(
          "fixed top-[66px] right-4 z-30 w-[240px] origin-top-right rounded-2xl border border-white/15 p-2 md:top-[76px] md:right-10",
          "bg-[color-mix(in_srgb,var(--color-brand-purple)_90%,transparent)] shadow-[inset_0_1px_0_#ffffff26,0_24px_60px_-12px_#2a1a4a99] backdrop-blur-xl backdrop-saturate-150",
          "transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.9,.3,1.2)]",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-[.3] opacity-0",
        )}
      >
        {sections.map((s, i) => {
          const dimmed = hovered !== null && hovered !== s.id;
          const style = { transitionDelay: open && !hovered ? `${BASE_DELAY_S + i * STAGGER_S}s` : "0s" } as CSSProperties;
          return (
            <button
              key={s.id}
              style={style}
              tabIndex={open ? 0 : -1}
              onMouseEnter={() => setHovered(s.id)}
              onFocus={() => setHovered(s.id)}
              onClick={() => {
                onClose();
                navigator.open(s.id);
              }}
              className={cn(
                "block w-full rounded-[10px] px-3.5 py-2.5 text-left text-lg font-medium text-white outline-none",
                "transition-[opacity,transform,filter,background-color] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
                "hover:bg-white/10 focus-visible:bg-white/10",
                !open && "translate-y-3.5 opacity-0 blur-[6px]",
                open && dimmed && "opacity-55 blur-[2px]",
                open && hovered === s.id && "translate-x-1.5",
              )}
            >
              {s.title}
            </button>
          );
        })}
      </nav>
    </>
  );
}
