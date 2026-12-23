import mongoose from "mongoose";

const cache = globalThis as unknown as { mongo?: Promise<typeof mongoose> };

export function db() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Defina MONGODB_URI em .env.local");
  cache.mongo ??= mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }).catch((error) => {
    cache.mongo = undefined;
    throw error;
  });
  return cache.mongo;
}
