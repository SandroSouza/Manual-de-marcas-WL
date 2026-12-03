"use client";

import { useEffect, useRef, useState } from "react";
import { BackgroundFx } from "@/components/ui/BackgroundFx";
import { BrandMark } from "@/components/ui/BrandMark";
import { useKey } from "@/hooks/useKey";
import { useBrand } from "@/providers/BrandProvider";
import { cn } from "@/lib/cn";
import { cardAnchor, sections } from "./registry";

interface SectionOverlayProps {
  activeId: string | null;
  onClose: () => void;
}

/** Tela cheia de uma seção. Monta só quando aberta e desmonta após fechar. */
export function SectionOverlay({ activeId, onClose }: SectionOverlayProps) {
  const brand = useBrand();
  const scroller = useRef<HTMLDivElement>(null);
  const [shownId, setShownId] = useState<string | null>(activeId);

  // Ajuste de estado durante a renderização (padrão recomendado pelo React):
  // guarda a última seção aberta para animar a saída antes de desmontar.
  if (activeId && activeId !== shownId) setShownId(activeId);

  useEffect(() => {
    if (activeId) scroller.current?.scrollTo(0, 0);
  }, [activeId]);

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  useKey("Escape", onClose, Boolean(activeId));

  const index = sections.findIndex((s) => s.id === shownId);
  if (index < 0) return null;
  const section = sections[index];
  const next = sections[index + 1];
  const { Content } = section;

  const goNext = () => {
    onClose();
    setTimeout(() => {
      if (next) document.getElementById(cardAnchor(next.id))?.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  };

  return (
    <div
      ref={scroller}
      role="dialog"
      aria-modal="true"
      aria-label={section.title}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !activeId) setShownId(null);
      }}
      className={cn(
        "fixed inset-0 z-50 overflow-y-auto bg-bg transition-[opacity,transform] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
        activeId
          ? "translate-y-0 opacity-100 starting:translate-y-10 starting:opacity-0"
          : "pointer-events-none translate-y-10 opacity-0",
      )}
    >
      <BackgroundFx />
      <div className="mx-auto max-w-[1280px] p-2 md:p-3">
        <div className="flex items-center justify-between px-2 py-3 md:px-4 md:py-5">
          <BrandMark className="text-lg md:text-[22px]" />
          <button onClick={onClose} className="rounded-xl bg-white px-[18px] py-3 text-sm font-medium shadow-[0_4px_20px_#0001]">
            ← Voltar
          </button>
        </div>

        <header className="relative overflow-hidden rounded-card bg-ink px-5 pt-12 pb-9 text-white md:px-[6%] md:pt-20 md:pb-16">
          <div className="pointer-events-none absolute -top-[20vw] -right-[10vw] h-[50vw] w-[50vw] rounded-full bg-[color-mix(in_srgb,var(--color-accent)_33%,transparent)] blur-[90px]" />
          <small className="text-sm text-white/50">
            {section.title}
          </small>
          <h2 className="relative mt-4 font-display text-[clamp(34px,8vw,130px)] font-bold uppercase italic leading-[.9] [overflow-wrap:anywhere] hyphens-auto text-balance" lang="pt-BR">
            {section.heading(brand)}
          </h2>
        </header>

        <Content />

        <button
          onClick={goNext}
          className="mt-3 flex w-full items-center justify-between rounded-card bg-ink px-5 py-7 text-left text-base font-medium text-white md:px-[6%] md:py-10 md:text-xl"
        >
          <span>{next ? "Próximo" : "Fim do manual"}</span>
          <b className="font-display text-3xl font-semibold uppercase md:text-5xl">
            {next ? `${next.title} →` : "Voltar ao início ↑"}
          </b>
        </button>
      </div>
    </div>
  );
}
