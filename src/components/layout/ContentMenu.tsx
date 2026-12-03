"use client";

import { sectionNumber, sections } from "@/features/sections/registry";
import { useSectionNavigator } from "@/features/sections/SectionNavigator";
import { cn } from "@/lib/cn";

interface ContentMenuProps {
  open: boolean;
  onClose: () => void;
}

export function ContentMenu({ open, onClose }: ContentMenuProps) {
  const navigator = useSectionNavigator();
  return (
    <div
      className={cn(
        "fixed top-[66px] right-4 z-30 w-[250px] rounded-2xl bg-white p-2.5 shadow-[0_10px_40px_#0002] transition-all duration-200 md:top-[76px] md:right-10",
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      {sections.map((s, i) => (
        <button
          key={s.id}
          onClick={() => {
            onClose();
            navigator.open(s.id);
          }}
          className="flex w-full gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-[15px] font-medium hover:bg-bg"
        >
          <small className="text-muted">{sectionNumber(i)}</small>
          {s.title}
        </button>
      ))}
    </div>
  );
}
