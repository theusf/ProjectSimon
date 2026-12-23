import { isValidObjectId } from "mongoose";
import { withDb } from "./db";

export type Point = { lat: number; lng: number };

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function findOngs(near?: Point, q = "", where = "") {
  return withDb(async ({ Ong }) => {
    const filter = {
      status: "approved" as const,
      ...(q && { tradeName: new RegExp(escapeRegex(q), "i") }),
      ...(where && { "address.district": new RegExp(escapeRegex(where), "i") }),
    };
    const fields = { tradeName: 1, "address.district": 1, "address.city": 1 };
    if (!near) {
      const ongs = await Ong.find(filter, fields).sort({ tradeName: 1 }).limit(20);
      return ongs.map((o) => ({ id: o.id as string, name: o.tradeName, ...place(o), km: null }));
    }
    const ongs = await Ong.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: [near.lng, near.lat] },
          distanceField: "meters",
          maxDistance: 50_000,
          query: filter,
          spherical: true,
        },
      },
      { $limit: 20 },
      { $project: { ...fields, meters: 1 } },
    ]);
    return ongs.map((o) => ({
      id: String(o._id),
      name: o.tradeName as string,
      ...place(o),
      km: o.meters / 1000,
    }));
  });
}

function place(o: { address?: { district?: string | null; city?: string | null } | null }) {
  return { district: o.address?.district ?? "", city: o.address?.city ?? "" };
}

export async function findOng(id: string) {
  if (!isValidObjectId(id)) return null;
  return withDb(async ({ Ong, Animal }) => {
    const ong = await Ong.findOne({ _id: id, status: "approved" });
    if (!ong) return null;
    const animals = await Animal.find({ ongId: id, available: true }).limit(50);
    return { ong, animals };
  });
}
