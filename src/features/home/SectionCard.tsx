"use client";

import { cardAnchor, sections } from "@/features/sections/registry";
import { useSectionNavigator } from "@/features/sections/SectionNavigator";
import { GlowFrame } from "@/components/ui/GlowFrame";
import { HoloCard } from "@/components/ui/HoloCard";
import { Reveal } from "@/components/ui/Reveal";

interface SectionCardProps {
  index: number;
}

export function SectionCard({ index }: SectionCardProps) {
  const section = sections[index];
  const { open } = useSectionNavigator();
  const { Art } = section;

  return (
    <Reveal>
      <HoloCard className="h-full">
        <GlowFrame delay={index % 2 ? 4 : 0} className="w-full">
          <button
            id={cardAnchor(section.id)}
            onClick={() => open(section.id)}
            className="surface group relative flex min-h-[360px] w-full flex-col text-left md:aspect-[1/.95] md:min-h-0"
          >
            <div className="flex flex-1 items-center justify-center [&>*]:transition-transform [&>*]:duration-500 group-hover:[&>*]:scale-[1.03]">
              <Art />
            </div>
            <div className="flex items-end justify-between p-5 md:p-6">
              <div>
                <h3 className="text-xl font-medium">{section.title}</h3>
                <p className="mt-1 text-sm text-muted">{section.tagline}</p>
              </div>
            </div>
          </button>
        </GlowFrame>
      </HoloCard>
    </Reveal>
  );
}
