"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import { InfoBlock } from "@/components/ui/InfoBlock";
import { useBrand } from "@/providers/BrandProvider";
import type { AssetItem } from "@/types/brand";

function AssetCard({ asset, symbol }: { asset: AssetItem; symbol: string }) {
  return (
    <div className="surface flex min-h-[300px] flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
      <div className="flex size-[72px] items-center justify-center rounded-[20px] bg-bg text-3xl text-accent">
        {asset.icon === "logo" ? <Image src={symbol} alt="" width={48} height={55} className="h-auto w-12" /> : asset.icon}
      </div>
      <div>
        <h5 className="text-[22px] font-medium">{asset.name}</h5>
        <p className="mt-1 text-sm text-muted">{asset.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="rounded-full bg-bg px-2.5 py-1 text-xs">{asset.format}</span>
          {asset.href ? (
            <a href={asset.href} download className="rounded-[10px] bg-ink px-4 py-2.5 text-sm font-medium text-white">
              Baixar ↓
            </a>
          ) : (
            <span className="rounded-[10px] bg-line px-4 py-2.5 text-sm font-medium text-muted">Em breve</span>
          )}
        </div>
      </div>
    </div>
  );
}

const elementTone = ["bg-white text-accent", "bg-accent text-white", "bg-ink text-brand-yellow"];

export default function AssetsSection() {
  const { assets, logo } = useBrand();
  return (
    <>
      <InfoBlock label="Sobre os assets">{assets.about}</InfoBlock>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {assets.items.map((a) => (
          <AssetCard key={a.name} asset={a} symbol={logo.symbol} />
        ))}
      </div>

      <InfoBlock label="Elementos gráficos">Ícones e formas de apoio que completam a linguagem visual.</InfoBlock>
      <div className="mt-3 grid grid-cols-3 gap-3 md:grid-cols-6">
        {assets.elements.map((e, i) => (
          <div key={e} className={`flex aspect-square items-center justify-center rounded-card text-[44px] ${elementTone[i % 3]}`}>
            {e}
          </div>
        ))}
      </div>
    </>
  );
}
