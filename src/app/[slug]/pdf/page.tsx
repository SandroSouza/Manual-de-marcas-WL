import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PdfView } from "@/features/manual/PdfView";
import { findManual } from "@/server/manuals";
import { hasAccess } from "@/server/access";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const manual = await findManual((await params).slug);
  return { title: manual ? `${manual.cliente} — Manual da Marca (PDF)` : "Manual", robots: { index: false, follow: false } };
}

export default async function ManualPdfPage({ params }: Props) {
  const { slug } = await params;
  const manual = await findManual(slug);
  if (!manual?.publicado) notFound();
  const liberado = manual.publico || (manual.senhaHash !== null && (await hasAccess(slug, manual.senhaHash)));
  if (!liberado) redirect(`/${slug}`);
  return <PdfView brand={manual.dados} themed={slug !== "wl-studio"} />;
}
