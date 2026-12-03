import { sections } from "@/features/sections/registry";
import { SectionCard } from "./SectionCard";

export function SectionGrid() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {sections.map((section, i) => (
        <SectionCard key={section.id} index={i} />
      ))}
    </div>
  );
}
