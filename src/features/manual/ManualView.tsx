import type { BrandConfig } from "@/types/brand";
import { BrandProvider } from "@/providers/BrandProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { SectionNavigator } from "@/features/sections/SectionNavigator";
import { BackgroundFx } from "@/components/ui/BackgroundFx";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCta } from "@/components/layout/FloatingCta";
import { Hero } from "@/features/home/Hero";
import { IntroText } from "@/features/home/IntroText";
import { SectionGrid } from "@/features/home/SectionGrid";
import { ClosingCta } from "@/features/home/ClosingCta";
import { themeFonts, themeVars } from "@/lib/theme";
import { ScrollTopOnLoad } from "@/components/layout/ScrollTopOnLoad";

/** O manual completo de uma marca. Recebe os dados por props: não sabe de onde vieram. */
export function ManualView({ brand: dados, themed = true }: { brand: BrandConfig; themed?: boolean }) {
  const fontes = themed ? themeFonts(dados) : null;
  const base = fontes ? { ...dados, typography: { ...dados.typography, fonts: fontes.fonts } } : dados;
  const brand = { ...base, client: themed };
  const vars = themed ? { ...themeVars(dados), ...fontes?.vars } : {};
  const tema = Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
  return (
    <BrandProvider brand={brand}>
      {tema && <style>{`:root{${tema}}`}</style>}
      {fontes?.css && <style>{fontes.css}</style>}
      <ToastProvider>
        <SectionNavigator>
          <ScrollTopOnLoad />
          <BackgroundFx />
          <Navbar />
          {!themed && <FloatingCta />}
          <main id="top">
            <Hero />
            <div className="mx-auto max-w-[1280px] p-3">
              <IntroText />
              <SectionGrid />
              {!themed && <ClosingCta />}
            </div>
          </main>
          <Footer />
        </SectionNavigator>
      </ToastProvider>
    </BrandProvider>
  );
}
