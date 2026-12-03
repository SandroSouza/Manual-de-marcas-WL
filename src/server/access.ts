import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const MAX_AGE_S = 60 * 60 * 24 * 30; // 30 dias
const cookieName = (slug: string) => `manual_${slug}`;

const secret = () => {
  const s = process.env.MANUAIS_SECRET;
  if (!s) throw new Error("MANUAIS_SECRET não configurado");
  return s;
};

/** A assinatura inclui um pedaço do hash da senha: trocar a senha derruba os acessos antigos. */
const sign = (slug: string, exp: number, senhaHash: string) =>
  createHmac("sha256", secret()).update(`${slug}:${exp}:${senhaHash.slice(-12)}`).digest("base64url");

export async function grantAccess(slug: string, senhaHash: string) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_S;
  (await cookies()).set(cookieName(slug), `${exp}.${sign(slug, exp, senhaHash)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: `/${slug}`,
    maxAge: MAX_AGE_S,
  });
}

export async function hasAccess(slug: string, senhaHash: string): Promise<boolean> {
  const value = (await cookies()).get(cookieName(slug))?.value;
  if (!value) return false;
  const [expRaw, mac] = value.split(".");
  const exp = Number(expRaw);
  if (!exp || exp < Date.now() / 1000 || !mac) return false;
  const expected = Buffer.from(sign(slug, exp, senhaHash));
  const given = Buffer.from(mac);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
