import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumb, itemList, JsonLd } from "@/components/JsonLd";
import { listDate, loadRegion, regionPath } from "@/lib/region";
import { contactEmail } from "@/lib/site";

const title = "ONGs de animais na Região Metropolitana de Campinas";
const joined = new Intl.ListFormat("pt-BR");

export async function generateMetadata(): Promise<Metadata> {
  const { ongs, covered } = await loadRegion();
  return {
    title,
    description: `Lista com ${ongs.length} ONGs de proteção animal em ${covered.length} cidades da região de Campinas (RMC), com endereço, contatos e onde adotar.`,
    alternates: { canonical: regionPath },
  };
}

export default async function RegionPage() {
  const { covered, missing, ongs, total } = await loadRegion();
  const adoption = covered.filter((city) => city.ongs.some((o) => o.helpWays.includes("adopt")));

  return (
    <article className="flex flex-col gap-8 py-4">
      <JsonLd
        graph={(url) => [breadcrumb(url, [[title, regionPath]]), itemList(url, title, ongs)]}
      />
      <header className="flex max-w-3xl flex-col gap-3">
        <h1 className="typography--h3 text-balance">{title}</h1>
        <p>
          O Padrinho reúne {ongs.length} ONGs de proteção animal em {covered.length} das {total}{" "}
          cidades da Região Metropolitana de Campinas (RMC). A busca é gratuita, e o contato é
          direto com a ONG.
        </p>
        <p className="text-muted text-sm">Lista de {listDate()}.</p>
      </header>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {covered.map((city) => (
          <section key={city.slug}>
            <h2 className="mb-2 font-semibold text-lg">
              <Link href={`/${city.slug}`} className="link link--accent">
                {city.name}
              </Link>
            </h2>
            <ul className="flex flex-col gap-1.5">
              {city.ongs.map((ong) => (
                <li key={ong.slug}>
                  <Link href={`/ongs/${ong.slug}`} className="link">
                    {ong.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="flex max-w-3xl flex-col gap-3 border-t pt-8 [&_h2]:font-semibold [&_h2]:text-lg">
        <h2>Onde adotar um animal na região de Campinas?</h2>
        <p>
          Há ONGs que trabalham com adoção em {joined.format(adoption.map((city) => city.name))}.
          Abra a página da cidade para ver quais são e fale direto com elas.
        </p>
        {missing.length > 0 && (
          <>
            <h2>Quais cidades ainda não têm ONG no Padrinho?</h2>
            <p>
              {joined.format(missing)}.
              {contactEmail && (
                <>
                  {" "}
                  Conhece uma ONG de lá?{" "}
                  <Link href="/contato" className="link link--accent">
                    Conte para a gente
                  </Link>
                  .
                </>
              )}
            </p>
          </>
        )}
      </div>
    </article>
  );
}
