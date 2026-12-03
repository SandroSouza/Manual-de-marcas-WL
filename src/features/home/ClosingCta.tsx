"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useBrand } from "@/providers/BrandProvider";

export function ClosingCta() {
  const { instagramUrl } = useBrand();
  return (
    <Reveal as="section" className="mt-3 rounded-card bg-ink px-5 py-16 text-center text-white md:px-[6%] md:py-[100px]">
      <h2 id="contato" className="font-display text-[clamp(56px,8vw,110px)] font-semibold uppercase leading-[.9]">
        Sua marca
        <br />
        merece um manual
      </h2>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded-xl bg-accent px-6 py-3.5 font-medium"
      >
        Chamar no Instagram ↗
      </a>
    </Reveal>
  );
}
