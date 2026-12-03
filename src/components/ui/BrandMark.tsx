"use client";

import { SafeImage as Image } from "@/components/ui/SafeImage";
import { useBrand } from "@/providers/BrandProvider";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
  size?: number;
  showVersion?: boolean;
}

/** Símbolo + nome da marca, usado na barra do topo, telas e rodapé. */
export function BrandMark({ className, size = 34, showVersion = false }: BrandMarkProps) {
  const { name, logo } = useBrand();
  return (
    <span className={cn("flex items-center gap-2.5 font-medium", className)}>
      <Image src={logo.symbol} alt="" width={size} height={size} className="h-auto" style={{ width: size }} />
      <span>{name}</span>
      {showVersion && <em className="rounded-md bg-accent px-1.5 py-0.5 text-[11px] not-italic text-white">v1.0</em>}
    </span>
  );
}
