import mongoose, { type Connection } from "mongoose";
import { modelsFor } from "@/models";

const cache = globalThis as unknown as { mongo?: Promise<Connection> };

function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Defina MONGODB_URI");
  const { DB_USER: user, DB_PASS: pass } = process.env;
  return mongoose
    .createConnection(uri, {
      // Credenciais fora da URI: a senha não precisa ser codificada.
      ...(user && pass ? { auth: { username: user, password: pass } } : {}),
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
      autoIndex: process.env.NODE_ENV === "development",
    })
    .asPromise();
}

export type Models = ReturnType<typeof modelsFor>;

export async function withDb<T>(run: (models: Models) => Promise<T>) {
  // O Workers não permite reaproveitar um socket em outra requisição.
  if (globalThis.navigator?.userAgent === "Cloudflare-Workers") {
    const connection = await connect();
    try {
      return await run(modelsFor(connection));
    } finally {
      await connection.close();
    }
  }
  cache.mongo ??= connect().catch((error) => {
    cache.mongo = undefined;
    throw error;
  });
  return run(modelsFor(await cache.mongo));
}
