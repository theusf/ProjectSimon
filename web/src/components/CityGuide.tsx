import Link from "next/link";
import { helpLabels, helpWays } from "@/lib/help";
import type { listNearbyCities, PublicOng } from "@/lib/ongs";

type Props = {
  city: string;
  ongs: PublicOng[];
  nearby: Awaited<ReturnType<typeof listNearbyCities>>;
};

// Texto no fim da página da cidade: quem ajuda com o quê e as cidades mais perto.
export function CityGuide({ city, ongs, nearby }: Props) {
  const ways = helpWays
    .map((way) => ({ way, ongs: ongs.filter((ong) => ong.helpWays.includes(way)) }))
    .filter((group) => group.ongs.length > 0);

  return (
    <div className="mt-8 grid gap-8 border-t pt-8 md:grid-cols-2">
      {ways.length > 0 && (
        <section>
          <h2 className="typography--h5 mb-3">Como ajudar os animais em {city}?</h2>
          <ul className="flex flex-col gap-2">
            {ways.map((group) => (
              <li key={group.way}>
                <b className="font-semibold">{helpLabels[group.way]}:</b>{" "}
                {group.ongs.map((ong, index) => (
                  <span key={ong.slug}>
                    {index > 0 && ", "}
                    <Link href={`/ongs/${ong.slug}`} className="link">
                      {ong.name}
                    </Link>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </section>
      )}
      {nearby.length > 0 && (
        <section>
          <h2 className="typography--h5 mb-3">Há ONGs de animais perto de {city}?</h2>
          <p className="mb-2">Sim. As cidades mais próximas com ONGs no Padrinho são:</p>
          <ul className="flex flex-col gap-2">
            {nearby.map(({ slug, name, count }) => (
              <li key={slug}>
                <Link href={`/${slug}`} className="link">
                  {name}
                </Link>{" "}
                ({count === 1 ? "1 ONG" : `${count} ONGs`})
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
