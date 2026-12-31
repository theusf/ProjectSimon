import Link from "next/link";
import { helpLabels, helpWays } from "@/lib/help";
import type { listNearbyCities, PublicOng } from "@/lib/ongs";
import { regionPath } from "@/lib/region";

const OngLinks = ({ ongs }: { ongs: PublicOng[] }) =>
  ongs.map((ong, index) => (
    <span key={ong.slug}>
      {index > 0 && ", "}
      <Link href={`/ongs/${ong.slug}`} className="link">
        {ong.name}
      </Link>
    </span>
  ));

type Props = {
  city: string;
  ongs: PublicOng[];
  nearby: Awaited<ReturnType<typeof listNearbyCities>>;
};

// Texto no fim da página da cidade: onde adotar, quem ajuda com o quê e as cidades mais perto.
export function CityGuide({ city, ongs, nearby }: Props) {
  const adoption = ongs.filter((ong) => ong.helpWays.includes("adopt"));
  const ways = helpWays
    .filter((way) => way !== "adopt")
    .map((way) => ({ way, ongs: ongs.filter((ong) => ong.helpWays.includes(way)) }))
    .filter((group) => group.ongs.length > 0);

  return (
    <div className="mt-8 grid gap-8 border-t pt-8 md:grid-cols-2">
      {adoption.length > 0 && (
        <section>
          <h2 className="typography--h5 mb-3">Onde adotar um animal em {city}?</h2>
          <p>
            {adoption.length === 1
              ? "1 ONG da cidade trabalha com adoção"
              : `${adoption.length} ONGs da cidade trabalham com adoção`}
            : <OngLinks ongs={adoption} />. Fale direto com a ONG para conhecer os animais.
          </p>
        </section>
      )}
      {ways.length > 0 && (
        <section>
          <h2 className="typography--h5 mb-3">Como ajudar os animais em {city}?</h2>
          <ul className="flex flex-col gap-2">
            {ways.map((group) => (
              <li key={group.way}>
                <b className="font-semibold">{helpLabels[group.way]}:</b>{" "}
                <OngLinks ongs={group.ongs} />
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
            <li>
              <Link href={regionPath} className="link link--accent">
                Ver toda a região
              </Link>
            </li>
          </ul>
        </section>
      )}
    </div>
  );
}
