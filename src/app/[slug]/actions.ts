"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { findManual } from "@/server/manuals";
import { grantAccess } from "@/server/access";

export interface UnlockState {
  error?: string;
}

const PENALTY_MS = 600; // atraso fixo: encarece tentativas em massa

export async function unlockManual(slug: string, _prev: UnlockState, form: FormData): Promise<UnlockState> {
  const senha = String(form.get("senha") ?? "");
  const manual = await findManual(slug);
  await new Promise((r) => setTimeout(r, PENALTY_MS));

  if (!manual?.publicado || !manual.senhaHash) return { error: "Este manual ainda não está disponível." };
  if (!senha || !(await bcrypt.compare(senha, manual.senhaHash))) return { error: "Senha incorreta." };

  await grantAccess(slug, manual.senhaHash);
  redirect(`/${slug}`);
}
