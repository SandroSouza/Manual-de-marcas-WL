import { brand } from "@/config/brand";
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
import { ScrollTopOnLoad } from "@/components/layout/ScrollTopOnLoad";

export default function HomePage() {
  return (
    <BrandProvider brand={brand}>
      <ToastProvider>
        <SectionNavigator>
          <ScrollTopOnLoad />
          <BackgroundFx />
          <Navbar />
          <FloatingCta />
          <main id="top">
            <Hero />
            <div className="mx-auto max-w-[1280px] p-3">
              <IntroText />
              <SectionGrid />
              <ClosingCta />
            </div>
          </main>
          <Footer />
        </SectionNavigator>
      </ToastProvider>
    </BrandProvider>
  );
}
