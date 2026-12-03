import type { BrandConfig } from "@/types/brand";
import { BrandProvider } from "@/providers/BrandProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { SectionNavigator } from "@/features/sections/SectionNavigator";
import { sections } from "@/features/sections/registry";
import { BrandMark } from "@/components/ui/BrandMark";
import { applyTheme } from "./applyTheme";
import { PrintOnLoad } from "./PrintOnLoad";

/** Versão para impressão/PDF: todas as seções em sequência, uma por página. */
export function PdfView({ brand: dados, themed = true }: { brand: BrandConfig; themed?: boolean }) {
  const { brand, styles } = applyTheme(dados, themed);
  return (
    <BrandProvider brand={brand}>
      {styles}
      <style>{`@page{size:A4;margin:12mm}@media print{.no-print{display:none!important}.pdf-page{break-before:page}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important;transition:none!important}}`}</style>
      <ToastProvider>
        <SectionNavigator>
          <PrintOnLoad />
          <main className="mx-auto max-w-[1100px] bg-bg">
            <section className="relative flex min-h-[90vh] flex-col items-start justify-end overflow-hidden rounded-card bg-hero p-10 text-white">
              <BrandMark className="text-[28px]" />
              <h1 className="mt-6 font-display text-[clamp(56px,9vw,120px)] font-bold uppercase italic leading-[.85]">Manual da Marca</h1>
              <p className="mt-4 max-w-[520px] text-white/70">{brand.name}</p>
            </section>
            {sections.map(({ id, title, heading, Content }) => (
              <section key={id} className="pdf-page px-2 py-10">
                <small className="text-sm font-medium text-muted">{title}</small>
                <h2 className="mt-2 mb-8 font-display text-[clamp(44px,7vw,90px)] font-bold uppercase italic leading-[.9]">{heading(brand)}</h2>
                <Content />
              </section>
            ))}
          </main>
        </SectionNavigator>
      </ToastProvider>
    </BrandProvider>
  );
}
