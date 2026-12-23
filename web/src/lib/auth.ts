import { createHash, randomBytes, type ScryptOptions, scrypt, timingSafeEqual } from "node:crypto";
import type { Types } from "mongoose";
import { cookies } from "next/headers";
import type { Models } from "./db";

const COOKIE = "sessao";
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const COST = { N: 2 ** 14, r: 8, p: 5 };

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

function derive(password: string, salt: Buffer, options: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 32, options, (error, key) => (error ? reject(error) : resolve(key)));
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, COST);
  return `${salt.toString("base64")}:${key.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":").map((part) => Buffer.from(part, "base64"));
  return timingSafeEqual(await derive(password, salt, COST), key);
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
