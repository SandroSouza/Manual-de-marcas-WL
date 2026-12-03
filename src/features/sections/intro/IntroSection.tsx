"use client";

import { InfoBlock } from "@/components/ui/InfoBlock";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { useBrand } from "@/providers/BrandProvider";

export default function IntroSection() {
  const { intro } = useBrand();
  const pillars = [
    { key: "a", title: "Missão", text: intro.mission },
    { key: "b", title: "Visão", text: intro.vision },
    { key: "c", title: "Valores", text: intro.values },
  ];

  return (
    <>
      <InfoBlock label="Sobre a marca">{intro.about}</InfoBlock>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.key} className="surface flex min-h-[260px] flex-col justify-between p-6 md:px-8 md:py-9">
            <span className="text-sm font-medium text-accent">({p.key})</span>
            <div>
              <DisplayTitle className="text-[44px]">{p.title}</DisplayTitle>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </div>
          </div>
        ))}
      </div>

      <InfoBlock label="Personalidade">
        <div className="flex flex-wrap gap-3">
          {intro.personality.map((trait, i) => (
            <b
              key={trait}
              className={
                "rounded-full border-[1.5px] px-7 py-2.5 font-display text-[clamp(32px,4vw,56px)] font-semibold uppercase " +
                (i % 2 ? "border-accent bg-accent text-white" : "border-ink")
              }
            >
              {trait}
            </b>
          ))}
        </div>
      </InfoBlock>
    </>
  );
}
