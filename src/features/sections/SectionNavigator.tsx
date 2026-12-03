"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { SectionOverlay } from "./SectionOverlay";

interface Navigator {
  open: (id: string) => void;
  close: () => void;
}

const NavigatorContext = createContext<Navigator>({ open: () => {}, close: () => {} });

/** Controla qual tela de seção está aberta. */
export function SectionNavigator({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const open = useCallback((id: string) => setActiveId(id), []);
  const close = useCallback(() => setActiveId(null), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <NavigatorContext.Provider value={value}>
      {children}
      <SectionOverlay activeId={activeId} onClose={close} />
    </NavigatorContext.Provider>
  );
}

export const useSectionNavigator = () => useContext(NavigatorContext);
