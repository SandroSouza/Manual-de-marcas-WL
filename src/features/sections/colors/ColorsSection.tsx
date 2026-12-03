"use client";

import { InfoBlock } from "@/components/ui/InfoBlock";
import { readableOn } from "@/lib/color";
import { useBrand } from "@/providers/BrandProvider";
import { Swatch } from "./Swatch";

export default function ColorsSection() {
  const { colors } = useBrand();
  const all = [...colors.primary, ...colors.support].filter((c) => c.usage > 0);

  return (
    <>
      <InfoBlock label="Sobre a paleta">{colors.about}</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
        {colors.primary.map((c) => (
          <Swatch key={c.hex} swatch={c} tall />
        ))}
      </div>

      <InfoBlock label="Cores de apoio">
        Cores secundárias para fundos, destaques e detalhes. Clique em qualquer cor para copiar o código.
      </InfoBlock>
      <div className="mt-3 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        {colors.support.map((c) => (
          <Swatch key={c.hex} swatch={c} />
        ))}
      </div>

      <InfoBlock label="Proporção de uso">Quanto de cada cor aparece nas peças da marca, em média.</InfoBlock>
      <div className="mt-3 flex h-[120px] overflow-hidden rounded-card">
        {all.map((c) => (
          <div
            key={c.hex}
            className="flex items-end p-4 text-sm font-medium"
            style={{ flex: c.usage, background: c.hex, color: readableOn(c.hex) }}
          >
            {c.usage}%
          </div>
        ))}
      </div>

      <InfoBlock label="Combinações">Pares de cor aprovados, com contraste suficiente para leitura.</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {colors.combos.map(([bg, fg]) => (
          <div
            key={bg + fg}
            className="flex aspect-[1.4] flex-col justify-between rounded-card p-7"
            style={{ background: bg, color: fg }}
          >
            <b className="font-display text-[44px] leading-[.9] font-semibold uppercase md:text-[56px]">Aa</b>
            <small className="text-[13px] opacity-70">
              {bg} + {fg}
            </small>
          </div>
        ))}
      </div>
    </>
  );
}
