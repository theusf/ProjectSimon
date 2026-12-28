// Enche um banco local vazio para a homologação: com as ONGs do secret HOMOLOG_ONGS
// (JSON em gzip e base64) ou, sem ele, com ONGs fictícias.
import { gunzipSync } from "node:zlib";
import mongoose from "mongoose";
import { modelsFor } from "../src/models";

const uri = process.env.MONGODB_URI ?? "";
if (!/^mongodb:\/\/(127\.0\.0\.1|localhost)[:/]/.test(uri)) {
  throw new Error("Este script só roda em banco local");
}

const fictitious = [
  { name: "Patinhas de Teste", city: "Campinas", district: "Cambuí", at: [-47.0536, -22.8963] },
  { name: "Gatil Exemplo", city: "Campinas", district: "Barão Geraldo", at: [-47.0836, -22.8266] },
  { name: "Só Cidade Fictícia", city: "Campinas", at: [-47.0608, -22.9056] },
  { name: "Focinho Fictício", city: "Valinhos", district: "Centro", at: [-46.9958, -22.9706] },
  { name: "Abrigo Modelo", city: "Americana", district: "Centro", at: [-47.3331, -22.7392] },
];

const secret = process.env.HOMOLOG_ONGS;
const ongs = secret
  ? JSON.parse(gunzipSync(Buffer.from(secret, "base64")).toString())
  : fictitious.map(({ name, city, district, at }) => ({
      tradeName: name,
      description: "ONG fictícia, criada só para testar o site.",
      address: { district, city, state: "SP" },
      location: { type: "Point", coordinates: at },
      status: "approved",
    }));

const connection = await mongoose.createConnection(uri).asPromise();
try {
  const { Ong } = modelsFor(connection);
  if (await Ong.countDocuments()) throw new Error("O banco já tem ONGs");
  await Ong.create(ongs);
  console.log(`${ongs.length} ONGs ${secret ? "do secret" : "fictícias"} criadas`);
} finally {
  await connection.close();
}
