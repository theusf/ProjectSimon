import { cache } from "react";
import { withDb } from "./db";
import type { HelpWay } from "./help";
import { distanceKm } from "./search";
import { slugify } from "./text";

// Só o que pode aparecer no site: nada de dono, status ou conta de pagamento.
export const listOngs = cache(() =>
  withDb(async ({ Ong, Animal }) => {
    const ongs = await Ong.find({ status: "approved" }).sort({ tradeName: 1 });
    const animals = await Animal.find({ ongId: { $in: ongs.map((o) => o._id) }, available: true });
    const used = new Set<string>();
    return ongs.map((o) => {
      const base = slugify(o.tradeName) || o.id;
      const slug = used.has(base) ? `${base}-${o.id.slice(-6)}` : base;
      used.add(slug);
      const [lng, lat] = o.location?.coordinates ?? [];
      return {
        slug,
        name: o.tradeName,
        logo: o.logoUrl ?? null,
        photo: o.photoUrl ?? null,
        description: o.description ?? null,
        since: o.since ?? null,
        visitInfo: o.visitInfo ?? null,
        helpWays: [...(o.helpWays ?? [])] as HelpWay[],
        website: o.website ?? null,
        instagram: o.instagram ?? null,
        whatsapp: o.whatsapp ?? null,
        cnpj: o.cnpj ?? null,
        street: [o.address?.street, o.address?.number].filter(Boolean).join(", "),
        district: o.address?.district ?? "",
        city: o.address?.city ?? "",
        state: o.address?.state ?? "",
        lat,
        lng,
        animals: animals
          .filter((a) => String(a.ongId) === o.id)
          .map((a) => ({
            id: a.id as string,
            name: a.name,
            species: a.species,
            description: a.description ?? null,
          })),
      };
    });
  }),
);

export type PublicOng = Awaited<ReturnType<typeof listOngs>>[number];

export async function listCities() {
  const cities = new Map((await listOngs()).map((ong) => [slugify(ong.city), ong.city]));
  return [...cities]
    .map(([slug, name]) => ({ slug, name }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

// As 3 cidades com ONGs mais perto desta, medidas entre as próprias ONGs.
export async function listNearbyCities(slug: string) {
  const ongs = await listOngs();
  const here = ongs.filter((ong) => slugify(ong.city) === slug);
  return (await listCities())
    .filter((city) => city.slug !== slug)
    .map((city) => {
      const there = ongs.filter((ong) => slugify(ong.city) === city.slug);
      const km = Math.min(...here.flatMap((a) => there.map((b) => distanceKm(a, b))));
      return { ...city, count: there.length, km };
    })
    .sort((a, b) => a.km - b.km)
    .slice(0, 3);
}
