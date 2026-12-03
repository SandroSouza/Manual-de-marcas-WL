"use client";

import type { CSSProperties } from "react";
import { InfoBlock } from "@/components/ui/InfoBlock";
import { useBrand } from "@/providers/BrandProvider";
import type { FontSpec } from "@/types/brand";
import { cn } from "@/lib/cn";

const fontStyle = (f: FontSpec, weight = f.weights.at(-1)): CSSProperties => ({
  fontFamily: f.family,
  fontWeight: weight,
  fontStyle: f.italic ? "italic" : "normal",
});

function FontCard({ font, index }: { font: FontSpec; index: number }) {
  return (
    <div
      className={cn("flex flex-col justify-between gap-6 overflow-hidden p-6 md:min-h-[460px] md:p-9", font.dark ? "rounded-card bg-ink text-white" : "surface")}
      style={{ fontFamily: font.family }}
    >
      <div className="flex justify-between text-sm opacity-60">
        <span>{font.role}</span>
        <span>0{index + 1}</span>
      </div>
      <div className="text-[clamp(110px,11vw,170px)] leading-none" style={fontStyle(font)}>
        Aa
      </div>
      <div>
        <h5 className="text-[32px] font-medium">{font.name}</h5>
        {font.previewWith && (
          <small className="text-[13px] opacity-60">
            Prévia com {font.previewWith} · envie o arquivo da {font.name}
          </small>
        )}
        <div className="mt-2.5 text-[15px] leading-normal break-all opacity-70 md:text-lg">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
          <br />
          abcdefghijklmnopqrstuvwxyz
          <br />
          0123456789 !?@#&
        </div>
        <div className="mt-3.5 flex flex-wrap gap-2.5">
          {font.weights.map((w) => (
            <span key={w} className="rounded-full border border-current px-3 py-1.5 text-sm opacity-80" style={{ fontWeight: w }}>
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TypographySection() {
  const { typography } = useBrand();
  const { fonts, scale } = typography;

  return (
    <>
      <InfoBlock label="Sobre as fontes">{typography.about}</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {fonts.map((f, i) => (
          <FontCard key={f.name} font={f} index={i} />
        ))}
      </div>

      <InfoBlock label="Hierarquia">Tamanhos e pesos padrão para manter a leitura organizada em todas as peças.</InfoBlock>
      <div className="surface mt-3 overflow-hidden">
        {scale.map((step) => {
          const f = fonts[step.font];
          return (
            <div
              key={step.name}
              className="grid items-center gap-1.5 border-b border-line p-5 last:border-0 md:grid-cols-[160px_1fr_180px] md:gap-6 md:px-9 md:py-7"
            >
              <small className="text-[13px] text-muted">{step.name}</small>
              <div
                className="leading-[1.1] md:truncate"
                style={{ ...fontStyle(f, step.weight), fontSize: `min(${step.size}px, ${(step.size / 5).toFixed(1)}vw)` }}
              >
                {step.sample}
              </div>
              <small className="text-[13px] text-muted">
                {f.name} · {step.size}px · {step.weight}
              </small>
            </div>
          );
        })}
      </div>

      <div className="mt-3 rounded-card bg-accent px-5 py-12 text-white md:px-[6%] md:py-[72px]">
        <h3 className="text-[clamp(48px,7vw,96px)] leading-[.9]" style={fontStyle(fonts[0])}>
          {typography.title}
        </h3>
        <p className="mt-6 max-w-[560px] text-lg leading-normal opacity-85" style={{ fontFamily: fonts[fonts.length - 1].family }}>
          {typography.about}
        </p>
      </div>
    </>
  );
}
