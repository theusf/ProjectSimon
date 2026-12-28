import { type Connection, type InferSchemaType, type Model, Schema } from "mongoose";
import { helpWays } from "@/lib/help";

const ref = (name: string, required = true) => ({
  type: Schema.Types.ObjectId,
  ref: name,
  required,
});
const text = { type: String, required: true, trim: true } as const;
const cents = { type: Number, required: true, min: 0, validate: Number.isInteger } as const;

const userSchema = new Schema(
  {
    name: text,
    email: { ...text, unique: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["donor", "ong", "admin"], default: "donor" },
  },
  { timestamps: true },
);

const sessionSchema = new Schema({
  tokenHash: { ...text, unique: true },
  userId: ref("User"),
  expiresAt: { type: Date, required: true, expires: 0 },
});

const ongSchema = new Schema(
  {
    ownerId: { ...ref("User", false), index: true }, // vazio em ONG indexada, ainda sem conta
    legalName: { type: String, trim: true }, // preenchida na aprovação, a partir do CNPJ
    tradeName: text,
    cnpj: { type: String, trim: true, match: /^\d{14}$/ }, // opcional só em ONG indexada
    description: { type: String, maxlength: 1000 },
    logoUrl: { type: String, maxlength: 500 }, // https, veja lib/links
    photoUrl: { type: String, maxlength: 500 }, // https, foto de capa do perfil
    // Detalhes opcionais do perfil público, editados no painel.
    since: { type: Number, min: 1900, max: 2100, validate: Number.isInteger },
    visitInfo: { type: String, maxlength: 200 },
    helpWays: [{ type: String, enum: helpWays }], // formas de ajudar, veja lib/help
    website: { type: String, maxlength: 200 }, // sempre http(s), veja lib/links
    instagram: { type: String, maxlength: 30 }, // só o nome do perfil
    whatsapp: { type: String, match: /^\d{10,13}$/ }, // opcional: muitas ONGs não divulgam
    address: {
      // Opcionais: a busca usa `location`, e o cadastro pede só bairro, cidade e UF.
      // Sem bairro, `location` é o centro da cidade e a distância não aparece.
      cep: String,
      street: String,
      number: String,
      district: { type: String, trim: true },
      city: text,
      state: { ...text, uppercase: true, maxlength: 2 },
    },
    location: {
      type: { type: String, enum: ["Point"], required: true },
      coordinates: { type: [Number], required: true }, // [lng, lat]
    },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    paymentAccount: {
      type: { provider: String, externalId: String, status: String },
      select: false,
    },
  },
  { timestamps: true },
);
ongSchema.index({ location: "2dsphere" });
// Único só entre as que têm CNPJ. O nome próprio evita conflito com o antigo cnpj_1.
ongSchema.index({ cnpj: 1 }, { name: "cnpj_optional_unique", unique: true, sparse: true });

const animalSchema = new Schema(
  {
    ongId: ref("Ong"),
    name: text,
    species: { type: String, enum: ["dog", "cat", "other"], required: true },
    sex: { type: String, enum: ["male", "female"] },
    birthDate: Date,
    description: String,
    photos: [String],
    available: { type: Boolean, default: true },
  },
  { timestamps: true },
);
animalSchema.index({ ongId: 1, available: 1 });

const sponsorshipSchema = new Schema(
  {
    userId: ref("User"),
    ongId: { ...ref("Ong"), index: true },
    animalId: ref("Animal", false), // figurativo: o dinheiro é sempre da ONG
    amountCents: cents,
    frequency: { type: String, enum: ["once", "monthly"], required: true },
    status: {
      type: String,
      enum: ["pending", "active", "completed", "cancelled"],
      default: "pending",
    },
    providerSubscriptionId: String,
    cancelledAt: Date,
  },
  { timestamps: true },
);
sponsorshipSchema.index({ userId: 1, status: 1 });

const paymentSchema = new Schema(
  {
    sponsorshipId: { ...ref("Sponsorship"), index: true },
    providerPaymentId: { ...text, unique: true },
    amountCents: cents,
    platformFeeCents: cents,
    status: {
      type: String,
      enum: ["pending", "approved", "refused", "refunded"],
      default: "pending",
    },
    paidAt: Date,
  },
  { timestamps: true },
);

export function modelsFor(connection: Connection) {
  function define<S extends Schema>(name: string, schema: S) {
    return (connection.models[name] ?? connection.model(name, schema)) as Model<InferSchemaType<S>>;
  }
  return {
    User: define("User", userSchema),
    Session: define("Session", sessionSchema),
    Ong: define("Ong", ongSchema),
    Animal: define("Animal", animalSchema),
    Sponsorship: define("Sponsorship", sponsorshipSchema),
    Payment: define("Payment", paymentSchema),
  };
}
