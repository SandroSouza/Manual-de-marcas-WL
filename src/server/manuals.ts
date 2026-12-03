import "server-only";
import { neon } from "@neondatabase/serverless";
import type { BrandConfig } from "@/types/brand";

export interface ManualRecord {
  slug: string;
  cliente: string;
  publicado: boolean;
  publico: boolean;
  senhaHash: string | null;
  dados: BrandConfig;
  atualizadoEm: string;
}

const databaseUrl = () => process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "";

/** Busca o manual de um cliente na tabela manuais_marca (banco da Central). */
export async function findManual(slug: string): Promise<ManualRecord | null> {
  const url = databaseUrl();
  if (!url || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  const sql = neon(url);
  const rows = await sql`
    select slug, cliente, publicado, publico, senha_hash, dados, atualizado_em
    from manuais_marca where slug = ${slug} limit 1`;
  const r = rows[0];
  if (!r) return null;
  return {
    slug: r.slug,
    cliente: r.cliente,
    publicado: r.publicado,
    publico: r.publico,
    senhaHash: r.senha_hash,
    dados: r.dados as BrandConfig,
    atualizadoEm: String(r.atualizado_em),
  };
}
