"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BrandConfig } from "@/types/brand";

/**
 * Inversão de dependência: os componentes pedem "uma marca" ao contexto,
 * sem importar a configuração concreta. Trocar de cliente = trocar o valor aqui.
 */
const BrandContext = createContext<BrandConfig | null>(null);

export function BrandProvider({ brand, children }: { brand: BrandConfig; children: ReactNode }) {
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand(): BrandConfig {
  const brand = useContext(BrandContext);
  if (!brand) throw new Error("useBrand precisa estar dentro de <BrandProvider>");
  return brand;
}
