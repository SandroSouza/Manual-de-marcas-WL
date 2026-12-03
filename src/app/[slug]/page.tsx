import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ManualView } from "@/features/manual/ManualView";
import { findManual } from "@/server/manuals";
import { hasAccess } from "@/server/access";
import { PasswordGate } from "./PasswordGate";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const manual = await findManual((await params).slug);
  return {
    title: manual ? `${manual.cliente} — Manual da Marca` : "Manual não encontrado",
    robots: { index: false, follow: false },
  };
}

export default async function ClientManualPage({ params }: Props) {
  const { slug } = await params;
  const manual = await findManual(slug);
  if (!manual?.publicado) notFound();

  const liberado = manual.publico || (manual.senhaHash !== null && (await hasAccess(slug, manual.senhaHash)));
  if (!liberado) return <PasswordGate slug={slug} cliente={manual.cliente} />;

  return <ManualView brand={manual.dados} themed={slug !== "wl-studio"} />;
}
