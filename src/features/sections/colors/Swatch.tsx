"use client";

import { isVeryLight, readableOn, toRgb } from "@/lib/color";
import { useToast } from "@/providers/ToastProvider";
import type { Swatch as SwatchData } from "@/types/brand";
import { cn } from "@/lib/cn";

/** Amostra de cor clicável: copia o HEX e avisa. */
export function Swatch({ swatch, tall = false }: { swatch: SwatchData; tall?: boolean }) {
  const notify = useToast();
  const copy = () => {
    navigator.clipboard?.writeText(swatch.hex).catch(() => {});
    notify(`${swatch.hex} copiado`);
  };

  return (
    <button
      onClick={copy}
      className={cn(
        "group relative flex flex-col justify-between rounded-card p-6 text-left transition-transform duration-300 hover:scale-[.99]",
        tall ? "min-h-[200px] md:min-h-[340px]" : "min-h-[200px] md:min-h-[240px]",
      )}
      style={{
        background: swatch.hex,
        color: readableOn(swatch.hex),
        boxShadow: isVeryLight(swatch.hex) ? "inset 0 0 0 1px #0001" : undefined,
      }}
    >
      <span className="absolute top-5 right-5 rounded-full bg-white/20 px-2.5 py-1.5 text-xs opacity-0 transition-opacity group-hover:opacity-100">
        Copiar
      </span>
      <div>
        <h5 className="font-display text-[32px] leading-none font-semibold uppercase md:text-[40px]">{swatch.name}</h5>
        <div className="mt-1 text-[13px] opacity-75">{swatch.role}</div>
      </div>
      <div className="text-sm leading-relaxed font-medium">
        HEX {swatch.hex}
        <br />
        RGB {toRgb(swatch.hex)}
      </div>
    </button>
  );
}
