import type { PublicOng } from "./ongs";
import { formatKm } from "./text";

// Só o que os gráficos usam: a página da ONG não precisa levar as outras inteiras.
export type Peer = Pick<PublicOng, "slug" | "name" | "since"> & { km?: number | null };

export function compareDistance(peers: Peer[], slug: string) {
  const placed = peers
    .flatMap(({ km, ...peer }) => (km == null ? [] : [{ ...peer, km }]))
    .sort((a, b) => a.km - b.km);
  const index = placed.findIndex((peer) => peer.slug === slug);
  if (index < 0) return null;
  const max = Math.max(10, Math.ceil(placed[placed.length - 1].km / 10) * 10);
  return {
    value: formatKm(placed[index].km),
    caption: `${index === 0 ? "A" : `A ${index + 1}ª`} mais perto de você`,
    from: "Você",
    to: `${max} km`,
    dots: placed.map(({ slug, name, km }) => ({
      slug,
      label: `${name} · ${formatKm(km)}`,
      position: (km / max) * 100,
    })),
  };
}

export function compareSince(peers: Peer[], slug: string) {
  const dated = peers.flatMap(({ since, ...peer }) => (since ? [{ ...peer, since }] : []));
  const current = dated.find((peer) => peer.slug === slug);
  if (!current) return null;
  const start = Math.floor(Math.min(...dated.map((peer) => peer.since)) / 10) * 10;
  const span = Math.max(1, new Date().getFullYear() - start);
  const older = dated.filter((peer) => peer.since < current.since).length;
  const captions = ["A mais antiga daqui", "1 ONG daqui é mais antiga"];
  return {
    // O ano, e não "há 4 anos": a página é gerada no build e o número ficaria velho.
    value: `Desde ${current.since}`,
    caption: dated.length === 1 ? "" : (captions[older] ?? `${older} ONGs daqui são mais antigas`),
    from: String(start),
    to: "Hoje",
    dots: dated.map(({ slug, name, since }) => ({
      slug,
      label: `${name} · desde ${since}`,
      position: ((since - start) / span) * 100,
    })),
  };
}
