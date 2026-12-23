import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { Types } from "mongoose";
import { cookies } from "next/headers";
import type { Models } from "./db";

const COOKIE = "sessao";
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

// O navegador já fez o cálculo caro (lib/password). Aqui basta um hash rápido, que cabe no
// limite de CPU do plano gratuito do Workers e impede usar o valor do banco para entrar.
export const isPasswordKey = (value: string) => /^[0-9a-f]{64}$/.test(value);
export const hashPassword = (key: string) => sha256(key);

export function verifyPassword(key: string, stored: string) {
  const hash = Buffer.from(sha256(key));
  const expected = Buffer.from(stored);
  return hash.length === expected.length && timingSafeEqual(hash, expected);
}

// O banco guarda só o hash do token: um vazamento da coleção não dá acesso às contas.
export async function startSession({ Session }: Models, userId: Types.ObjectId) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_MS);
  await Session.create({ tokenHash: sha256(token), userId, expiresAt });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession({ Session }: Models) {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await Session.deleteOne({ tokenHash: sha256(token) });
  jar.delete(COOKIE);
}

// Sem cookie não há o que buscar: evita abrir conexão com o banco à toa.
export const hasSession = async () => (await cookies()).has(COOKIE);

// ONG da pessoa logada, ou null. Toda ação do painel parte daqui.
export async function currentOng({ Session, Ong }: Models) {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = await Session.findOne({
    tokenHash: sha256(token),
    expiresAt: { $gt: new Date() },
  });
  return session && Ong.findOne({ ownerId: session.userId });
}
