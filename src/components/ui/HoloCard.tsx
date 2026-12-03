"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

interface HoloCardProps {
  children: ReactNode;
  className?: string;
}

const MAX = 10; // graus de inclinação

/**
 * Card 3D com reflexo holográfico.
 * Mouse/dedo: inclina e move o reflexo (variáveis CSS, sem re-render).
 * Rolagem: o reflexo atravessa o card sozinho (CSS scroll-driven), bom no celular.
 */
export function HoloCard({ children, className }: HoloCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - py) * MAX * 2}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * MAX * 2}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.dataset.active = "true";
    });
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
    delete el.dataset.active;
  };

  return (
    <div className={cn("holo-wrap", className)}>
      <div ref={ref} className="holo" onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave} onPointerUp={leave}>
        {children}
        <i className="holo-sheen" aria-hidden />
        <i className="holo-glare" aria-hidden />
      </div>
    </div>
  );
}
