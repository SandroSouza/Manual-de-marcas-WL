"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useBrand } from "@/providers/BrandProvider";

export function IntroText() {
  const { introHeadline, introHeadlineMuted } = useBrand();
  return (
    <Reveal as="p" className="max-w-[1100px] px-5 pt-[72px] pb-14 text-[clamp(24px,3vw,40px)] font-medium leading-tight tracking-tight md:px-[6%] md:pt-[120px] md:pb-[100px]">
      {introHeadline} <em className="not-italic text-muted">{introHeadlineMuted}</em>
    </Reveal>
  );
}
