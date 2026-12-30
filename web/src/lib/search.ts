import type { PublicOng } from "./ongs";
import { plain } from "./text";

export type Point = { lat: number; lng: number };

const MAX_KM = 50;

export function distanceKm(a: Point, b: Point) {
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

// A busca roda no navegador: a localização da pessoa nunca chega ao servidor.
export function searchOngs(ongs: PublicOng[], q: string, where: string, near?: Point) {
  const found = ongs.filter(
    (ong) =>
      plain(ong.name).includes(plain(q)) &&
      [ong.district, ong.city].some((place) => plain(place).includes(plain(where))),
  );
  // Sem bairro, o ponto é só o centro da cidade: a distância seria falsa, então fica no fim.
  const vagueLast = (a: PublicOng, b: PublicOng) => Number(!a.district) - Number(!b.district);
  if (!near) return found.sort(vagueLast).map((ong) => ({ ...ong, km: null }));
  return found
    .map((ong) => ({ ...ong, km: distanceKm(near, ong) }))
    .filter((ong) => ong.km <= MAX_KM)
    .sort((a, b) => vagueLast(a, b) || a.km - b.km)
    .map((ong) => ({ ...ong, km: ong.district ? ong.km : null }));
}
