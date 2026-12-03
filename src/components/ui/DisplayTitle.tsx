import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface DisplayTitleProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Título em caixa alta na fonte condensada da interface. */
export function DisplayTitle({ as: Tag = "h5", className, children }: DisplayTitleProps) {
  return <Tag className={cn("font-display font-semibold uppercase leading-none", className)}>{children}</Tag>;
}
