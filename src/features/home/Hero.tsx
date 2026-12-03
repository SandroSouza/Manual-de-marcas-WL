"use client";

import { useBrand } from "@/providers/BrandProvider";

const lights = [
  "left-1/4 top-[35%] size-[55vw] bg-hero-1 animate-[drift-1_14s_ease-in-out_infinite_alternate]",
  "left-[5%] top-[10%] size-[40vw] bg-hero-2 opacity-45 animate-[drift-2_18s_ease-in-out_infinite_alternate]",
  "left-[60%] top-[15%] size-[35vw] bg-[color-mix(in_srgb,var(--color-accent)_33%,transparent)] animate-[drift-3_16s_ease-in-out_infinite_alternate]",
];

export function Hero() {
  const { heroTitle, heroText } = useBrand();
  return (
    <section className="hero-grid relative flex h-svh min-h-[620px] w-full items-center justify-center overflow-hidden bg-hero">
      <div className="pointer-events-none absolute -inset-[20%]" aria-hidden>
        {lights.map((cls) => (
          <b key={cls} className={`hero-light ${cls}`} />
        ))}
      </div>

      <div className="glass relative z-[2] mx-4 animate-[rise_.9s_both_cubic-bezier(.2,.8,.2,1)] rounded-3xl px-5 py-7 md:mx-0 md:rounded-[32px] md:px-[72px] md:py-12">
        <h1 className="text-center font-display text-[clamp(56px,17vw,96px)] md:text-[clamp(56px,15vw,190px)] font-bold uppercase italic leading-[.85] text-white">
          <span className="block">{heroTitle[0]}</span>
          <span className="block">{heroTitle[1]}</span>
        </h1>
      </div>

      <p className="absolute inset-x-5 bottom-24 z-[2] text-[15px] leading-relaxed text-white/60 md:inset-x-auto md:bottom-7 md:left-7 md:max-w-[440px] md:text-base">
        {heroText}
      </p>
    </section>
  );
}
