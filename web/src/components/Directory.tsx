"use client";

import { useSearchParams } from "next/navigation";
import type { PublicOng } from "@/lib/ongs";
import { searchOngs } from "@/lib/search";
import { NearIcon } from "./Icons";
import { OngDetail } from "./OngDetail";
import { type City, OngList } from "./OngList";
import { SearchBar } from "./SearchBar";
import { SearchHero } from "./SearchHero";
import { ShareButton } from "./ShareButton";
import { WithAds } from "./WithAds";

type Params = Record<string, string>;
type Props = {
  ongs: PublicOng[];
  title: string;
  intro?: string;
  cities?: City[];
  locate?: boolean;
};

const queryOf = (params: Params) =>
  new URLSearchParams(Object.entries(params).filter(([, value]) => value));

// O Next mantém useSearchParams em dia com o pushState, sem buscar nada no servidor.
function navigate(params: Params) {
  window.history.pushState(null, "", `${window.location.pathname}?${queryOf(params)}`);
}

// Ao abrir o site: não desfaz uma busca nem fecha uma ONG aberta enquanto a permissão era pedida.
function arrive(near: Params) {
  const params = Object.fromEntries(new URLSearchParams(window.location.search));
  if (["q", "where", "lat", "ong"].some((key) => params[key])) return;
  window.history.replaceState(null, "", `?${queryOf(near)}`);
}

export function Directory(props: Props) {
  return <DirectoryView {...props} params={Object.fromEntries(useSearchParams())} />;
}

export function DirectoryView({
  ongs,
  title,
  intro,
  cities,
  locate,
  params,
}: Props & { params: Params }) {
  const { q = "", where = "", lat, lng, ong: selected } = params;
  const arriving = locate && !q && !where && !lat && !selected;
  const point = { lat: Number(lat), lng: Number(lng) };
  const near = lat && lng && Number.isFinite(point.lat + point.lng) ? point : undefined;
  const nearby = searchOngs(ongs, q, where, near);
  const far = near && nearby.length === 0;
  const results = far ? searchOngs(ongs, q, where) : nearby;
  const current = results.find((ong) => ong.slug === selected) ?? results[0];
  // Os gráficos comparam com todas as ONGs da página, e não só com as que a busca achou.
  const peers = near && !far ? searchOngs(ongs, "", "", near) : ongs;
  // No celular aparece um painel por vez: a lista ou a ONG aberta.
  const listOnly = selected ? "max-md:hidden" : "";
  const detailOnly = selected ? "" : "max-md:hidden";

  return (
    <div data-fit className="flex flex-col gap-3">
      <SearchHero title={title} intro={intro} className={listOnly}>
        <SearchBar
          key={where}
          q={q}
          where={where}
          onSearch={navigate}
          onArrival={arriving ? arrive : undefined}
        />
      </SearchHero>
      {!current && <p>Nenhuma ONG encontrada.</p>}
      {current && (
        <WithAds fit>
          <div className="grid h-full gap-8 md:grid-cols-[2fr_3fr] fit:grid-rows-[minmax(0,1fr)]">
            <div className={`flex min-h-0 flex-col ${listOnly}`}>
              <div className="flex items-center justify-between gap-2 pr-2 pb-2">
                <p className="flex items-center gap-1.5 text-muted text-sm">
                  {near && !far && <NearIcon className="size-4" />}
                  {near && !far && "ONGs a até 50 km de você, da mais perto para a mais longe."}
                  {far && "Ainda não temos ONGs a até 50 km de você. Veja as que já estão aqui:"}
                  {!near && (results.length === 1 ? "1 ONG" : `${results.length} ONGs`)}
                </p>
                {/* Sem lat e lng: o link não pode levar a localização de quem compartilha. */}
                <ShareButton title="esta busca" path={`?${queryOf({ q, where })}`} />
              </div>
              <OngList
                ongs={results}
                current={current.slug}
                cities={cities}
                onOpen={(slug) => navigate({ ...params, ong: slug })}
              />
            </div>
            {/* A key volta a rolagem ao topo quando a ONG muda. */}
            <div
              key={current.slug}
              className={`min-h-0 [scrollbar-width:thin] fit:overflow-y-auto ${detailOnly}`}
            >
              {selected && (
                <button
                  type="button"
                  onClick={() => navigate({ ...params, ong: "" })}
                  className="link mb-3 md:hidden"
                >
                  Voltar
                </button>
              )}
              <OngDetail ong={current} peers={peers} km={current.km} />
            </div>
          </div>
        </WithAds>
      )}
    </div>
  );
}
