"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

interface RevealProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Faz o conteúdo surgir suavemente na primeira vez que entra na tela. */
export function Reveal({ as: Tag = "div", className, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>({ once: true, threshold: 0.15 });
  return (
    <Tag ref={ref} data-visible={inView} className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}
