"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import type { CSSProperties } from "react";
import { InfoBlock } from "@/components/ui/InfoBlock";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { useBrand } from "@/providers/BrandProvider";
import type { MediaItem } from "@/types/brand";

function MediaTile({ item, ratio, sizes }: { item: MediaItem; ratio: string; sizes: string }) {
  return (
    <figure className="relative overflow-hidden rounded-card bg-white" style={{ aspectRatio: ratio }}>
      <Image src={item.src} alt={item.label} fill sizes={sizes} className="object-cover" />
      <figcaption className="absolute bottom-4 left-5 rounded-full bg-white/85 px-2.5 py-1 text-[13px] text-ink">
        {item.label}
      </figcaption>
    </figure>
  );
}

const misuses: { label: string; style: CSSProperties; tile?: string }[] = [
  { label: "Não distorcer", style: { transform: "scaleX(1.5)" } },
  { label: "Não trocar as cores", style: { filter: "hue-rotate(140deg)" } },
  { label: "Não rotacionar", style: { transform: "rotate(-20deg)" } },
  { label: "Não usar sem contraste", style: { opacity: 0.35 }, tile: "!bg-[#cfcfcf]" },
];

export default function LogoSection() {
  const { logo } = useBrand();
  const primary = (logo.full ?? []).find((i) => i.src);

  return (
    <>
      <InfoBlock label="Sobre o logo">{logo.about}</InfoBlock>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {(logo.full ?? []).filter((i) => i.src).map((item) => (
          <MediaTile key={item.src} item={item} ratio="1.5" sizes="(max-width: 760px) 100vw, 640px" />
        ))}
      </div>

      <InfoBlock label="Símbolo">
        O mascote também funciona sozinho, em avatares, ícones e assinaturas. Use a versão roxa em fundos claros ou
        pretos e a amarela em fundos roxos ou pretos.
      </InfoBlock>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        {(logo.symbols ?? []).filter((i) => i.src).map((item) => (
          <MediaTile key={item.src} item={item} ratio="1" sizes="(max-width: 760px) 50vw, 320px" />
        ))}
      </div>

      <InfoBlock label="Escrita do logo">
        <Image
          src={logo.wordmark}
          alt="Escrita do logo"
          width={1541}
          height={1221}
          sizes="(max-width: 760px) 70vw, 420px"
          className="h-auto w-[min(70%,420px)]"
        />
        <p className="mt-5">
          O “WL” é desenhado em letras arredondadas e pesadas, e “Studio” vem logo abaixo, com o “i” sempre em amarelo. Fonte da marca:{" "}
          <b>{logo.wordmarkFont}</b>.
        </p>
      </InfoBlock>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="surface flex min-h-[300px] flex-col justify-between p-6 md:min-h-[360px] md:p-9">
          <div className="relative flex items-center gap-3 self-center rounded-xl border-[1.5px] border-dashed border-accent p-7 text-xl font-medium md:p-11 md:text-3xl">
            <span className="absolute top-2.5 left-1/2 text-[13px] text-accent">x</span>
            <Image src={logo.symbol} alt="" width={52} height={60} className="h-auto w-9 md:w-[52px]" />
            wl studio
          </div>
          <div>
            <DisplayTitle className="text-[40px]">Área de proteção</DisplayTitle>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              Mantenha ao redor do logo um espaço livre igual a <b>{logo.protection}</b>. Nenhum outro elemento deve
              invadir essa área.
            </p>
          </div>
        </div>
        <div className="surface flex min-h-[300px] flex-col justify-between p-6 md:min-h-[360px] md:p-9">
          <div className="flex items-end gap-7 self-center text-[13px] text-muted">
            {[
              { w: 96, label: "Digital" },
              { w: 56, label: "Padrão" },
              { w: 28, label: logo.minSize },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <Image src={logo.symbol} alt="" width={s.w} height={s.w * 1.15} style={{ width: s.w, height: "auto" }} />
                {s.label}
              </div>
            ))}
          </div>
          <div>
            <DisplayTitle className="text-[40px]">Tamanho mínimo</DisplayTitle>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              Abaixo do tamanho mínimo o logo perde leitura. Use o símbolo isolado em espaços muito pequenos.
            </p>
          </div>
        </div>
      </div>

      <InfoBlock label="Usos incorretos">
        Para manter a marca reconhecível, nunca altere as proporções, as cores ou a posição do logo.
      </InfoBlock>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        {misuses.map((m) => (
          <div key={m.label} className={`surface relative flex aspect-square flex-col justify-between overflow-hidden p-5 ${m.tile ?? ""}`}>
            <span className="absolute top-4 right-[18px] flex size-[26px] items-center justify-center rounded-full bg-[#ff4d4d] text-[13px] text-white">
              ✕
            </span>
            <div className="flex flex-1 items-center justify-center">
              <Image src={primary?.src ?? logo.symbol} alt="" width={300} height={200} className="h-auto w-[85%] rounded-lg" style={m.style} />
            </div>
            <small className="text-[13px] text-muted">{m.label}</small>
          </div>
        ))}
      </div>
    </>
  );
}
