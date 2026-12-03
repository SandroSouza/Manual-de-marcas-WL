import type { ReactNode } from "react";

interface InfoBlockProps {
  label: string;
  children: ReactNode;
}

/** Bloco branco com rótulo à esquerda e conteúdo à direita. */
export function InfoBlock({ label, children }: InfoBlockProps) {
  return (
    <section className="surface mt-3 grid gap-4 px-5 py-8 md:grid-cols-[220px_1fr] md:gap-10 md:px-[6%] md:py-14">
      <h4 className="text-sm font-medium text-muted">{label}</h4>
      <div className="text-xl font-medium leading-snug tracking-tight md:text-[clamp(20px,2.2vw,30px)]">{children}</div>
    </section>
  );
}
