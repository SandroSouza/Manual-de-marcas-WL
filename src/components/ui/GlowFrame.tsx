"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

interface GlowFrameProps {
  children: ReactNode;
  className?: string;
  /** Atraso (s) para desencontrar o giro entre cards vizinhos. */
  delay?: number;
}

/**
 * Moldura com luz roxa e amarela girando atrás do conteúdo.
 * A luz fica numa camada própria (não dentro do card) e só gira quando visível.
 */
export function GlowFrame({ children, className, delay = 0 }: GlowFrameProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "100px" });
  const style = {
    "--glow-state": inView ? "running" : "paused",
    "--glow-delay": `${-delay}s`,
  } as CSSProperties;

  return (
    <div ref={ref} style={style} className={cn("relative isolate flex", className)}>
      <i className="glow-ring" aria-hidden />
      <i className="glow-halo" aria-hidden />
      {children}
    </div>
  );
}
