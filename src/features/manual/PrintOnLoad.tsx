"use client";
import { useEffect, useState } from "react";

/** Espera fontes e imagens carregarem e abre o "Salvar como PDF" do navegador. */
export function PrintOnLoad() {
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    let vivo = true;
    const esperar = async () => {
      await document.fonts.ready;
      await new Promise((r) => setTimeout(r, 1500)); // seções carregam sob demanda
      const imgs = Array.from(document.images).filter((i) => !i.complete);
      await Promise.all(imgs.map((i) => new Promise((r) => { i.onload = i.onerror = r; })));
      if (!vivo) return;
      setPronto(true);
      window.print();
    };
    esperar();
    return () => { vivo = false; };
  }, []);
  return (
    <div className="no-print fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-lg">
      {pronto ? (
        <button onClick={() => window.print()} className="font-medium">Salvar como PDF</button>
      ) : (
        <span>Preparando o PDF…</span>
      )}
    </div>
  );
}
