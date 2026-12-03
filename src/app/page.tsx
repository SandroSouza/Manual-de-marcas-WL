import { brand as fallbackBrand } from "@/config/brand";
import { ManualView } from "@/features/manual/ManualView";
import { findManual } from "@/server/manuals";

/** Página inicial: o manual da própria WL (público). Atualiza a cada minuto. */
export const revalidate = 60;

const WL_SLUG = "wl-studio";

export default async function HomePage() {
  // Se o banco estiver fora do ar, o site continua no ar com a versão fixa.
  const manual = await findManual(WL_SLUG).catch(() => null);
  return <ManualView brand={manual?.publicado ? manual.dados : fallbackBrand} themed={false} />;
}
