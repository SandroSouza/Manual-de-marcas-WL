"use client";

import { useCallback, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { cn } from "@/lib/cn";
import { ContentMenu } from "./ContentMenu";

/** Barra fixa do topo: escura sobre o banner, clara no restante da página. */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pastHero = useScrolledPast(useCallback(() => window.innerHeight - 60, []));

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-20 flex items-center justify-between border-b px-4 py-2.5 backdrop-blur-[10px] backdrop-saturate-[1.4] transition-colors duration-300 md:px-10 md:py-3.5",
          pastHero ? "border-black/5 bg-[#edededcc] text-ink" : "border-white/10 bg-[color-mix(in_srgb,var(--color-hero)_40%,transparent)] text-white",
        )}
      >
        <a href="#top" aria-label="Início">
          <BrandMark showVersion className="text-lg md:text-[22px]" size={28} />
        </a>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-[0_4px_20px_#0001] md:px-[18px] md:py-3 md:text-sm"
        >
          {menuOpen ? "✕ Fechar" : "☰ Conteúdo"}
        </button>
      </nav>
      <ContentMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
