import type { BrandConfig } from "@/types/brand";
import { themeFonts, themeVars } from "@/lib/theme";

/** Aplica o tema do cliente: devolve a marca com as fontes resolvidas e as tags <style> do tema. */
export function applyTheme(dados: BrandConfig, themed: boolean) {
  if (!themed) return { brand: dados, styles: null };
  const fontes = themeFonts(dados);
  const brand = { ...dados, typography: { ...dados.typography, fonts: fontes.fonts } };
  const tema = Object.entries({ ...themeVars(dados), ...fontes.vars }).map(([k, v]) => `${k}:${v}`).join(";");
  const styles = (
    <>
      {tema && <style>{`:root{${tema}}`}</style>}
      {fontes.css && <style>{fontes.css}</style>}
    </>
  );
  return { brand, styles };
}
