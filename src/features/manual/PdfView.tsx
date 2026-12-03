import type { BrandConfig } from "@/types/brand";
import { BrandProvider } from "@/providers/BrandProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { SectionNavigator } from "@/features/sections/SectionNavigator";
import { sections } from "@/features/sections/registry";
import { BrandMark } from "@/components/ui/BrandMark";
import { applyTheme } from "./applyTheme";
import { PrintOnLoad } from "./PrintOnLoad";
import { SafeImage } from "@/components/ui/SafeImage";

// Regras só da impressão: capa ocupa uma página, cada seção começa em página nova,
// cards nunca são cortados ao meio e elementos fixos (menus, avisos) somem.
const PRINT_CSS = `
@page{size:A4;margin:10mm}
.pdf-capa{min-height:90vh}
@media print{
  html,body{background:#fff!important}
  .no-print,[class*="fixed"]{display:none!important}
  .pdf-capa{height:276mm;min-height:0;break-after:page}
  .pdf-page{break-before:page}
  .pdf-page h2{break-after:avoid}
  .pdf-page [class*="rounded"],.pdf-page figure,.pdf-page img,.pdf-page video{break-inside:avoid}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important;transition:none!important}
}`;

/** Versão para impressão/PDF: todas as seções em sequência, uma por página. */
export function PdfView({ brand: dados, themed = true }: { brand: BrandConfig; themed?: boolean }) {
  const { brand, styles } = applyTheme(dados, themed);
  const capa = (brand.logo?.full ?? []).find((i) => i?.src)?.src ?? brand.logo?.symbol;
  return (
    <BrandProvider brand={brand}>
      {styles}
      <style>{PRINT_CSS}</style>
      <ToastProvider>
        <SectionNavigator>
          <PrintOnLoad />
          <main className="mx-auto max-w-[1100px]">
            <section className="pdf-capa relative flex flex-col justify-between overflow-hidden rounded-card bg-hero p-12 text-white">
              <div className="pointer-events-none absolute -top-1/4 -right-1/4 size-[80%] rounded-full bg-accent/40 blur-[90px]" />
              <BrandMark className="relative text-[26px]" />
              {capa && <SafeImage src={capa} alt={brand.name} width={600} height={300} className="relative mx-auto h-auto max-h-[40%] w-auto max-w-[70%] object-contain" />}
              <div className="relative">
                <h1 className="font-display text-[clamp(56px,9vw,110px)] font-bold uppercase italic leading-[.85]">Manual da Marca</h1>
                <p className="mt-4 text-lg text-white/70">{brand.name}</p>
              </div>
            </section>
            {sections.map(({ id, title, heading, Content }) => (
              <section key={id} className="pdf-page px-1 pt-6">
                <small className="text-sm font-medium text-muted">{title}</small>
                <h2 className="mt-1 mb-6 font-display text-[clamp(36px,5vw,64px)] font-bold uppercase italic leading-[.9]">{heading(brand)}</h2>
                <Content />
              </section>
            ))}
          </main>
        </SectionNavigator>
      </ToastProvider>
    </BrandProvider>
  );
}
