"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Near } from "@/lib/location";
import type { PublicOng } from "@/lib/ongs";
import { searchOngs } from "@/lib/search";
import { NearIcon } from "./Icons";
import { OngDetail } from "./OngDetail";
import { OngList } from "./OngList";
import { SearchBar } from "./SearchBar";
import { ShareButton } from "./ShareButton";
import { WithAds } from "./WithAds";

type Params = Record<string, string>;
type Props = {
  ongs: PublicOng[];
  title: string;
  intro?: string;
  locate?: boolean;
};

const queryOf = (params: Params) =>
  new URLSearchParams(Object.entries(params).filter(([, value]) => value));

// O Next mantém useSearchParams em dia com o pushState, sem buscar nada no servidor.
function navigate(params: Params) {
  window.history.pushState(null, "", `${window.location.pathname}?${queryOf(params)}`);
}

// Ao abrir o site: não mexe na busca nem na ONG que a pessoa abriu enquanto a permissão era pedida.
const isIdle = () => {
  const params = new URLSearchParams(window.location.search);
  return !["q", "where", "ong"].some((key) => params.get(key));
};

export function Directory(props: Props) {
  return <DirectoryView {...props} params={Object.fromEntries(useSearchParams())} />;
}

export function DirectoryView({ ongs, title, intro, locate, params }: Props & { params: Params }) {
  const { q = "", where = "", ong: selected } = params;
  // Fica só na memória da página: no endereço, iria junto em links e nas estatísticas.
  const [here, setHere] = useState<Near>();
  const arriving = locate && !q && !where && !here && !selected;
  const near = here && !where ? { lat: Number(here.lat), lng: Number(here.lng) } : undefined;
  const nearby = searchOngs(ongs, q, where, near);
  const far = near && nearby.length === 0;
  const results = far ? searchOngs(ongs, q, where) : nearby;
  const current = results.find((ong) => ong.slug === selected) ?? results[0];
  // Os gráficos comparam com todas as ONGs da página, e não só com as que a busca achou.
  const peers = near && !far ? searchOngs(ongs, "", "", near) : ongs;
  const count = results.length === 1 ? "1 ONG" : `${results.length} ONGs`;
  const heading = <h1 className="typography--h4 text-balance">{title}</h1>;
  const detail = useRef<HTMLDivElement>(null);

  // Quem abre outra ONG com a página rolada começa pelo topo dela.
  useEffect(() => {
    if (selected && detail.current && detail.current.getBoundingClientRect().top < 0) {
      detail.current.scrollIntoView();
    }
  }, [selected]);

  // No celular aparece um painel por vez: a lista ou a ONG aberta.
  const listOnly = selected ? "max-md:hidden" : "";
  const detailOnly = selected ? "" : "max-md:hidden";

  return (
    <div className="flex flex-col gap-4">
      <div className="py-1 md:py-4">
        <SearchBar
          key={where}
          q={q}
          where={where}
          onSearch={(search, found) => {
            if (found) setHere(found);
            navigate(search);
          }}
          onArrival={arriving ? (found) => isIdle() && setHere(found) : undefined}
        />
      </div>
      {!current && (
        <div className="flex flex-col gap-2">
          {heading}
          <p>Nenhuma ONG encontrada.</p>
        </div>
      )}
      {current && (
        <WithAds>
          <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr]">
            {/* A lista rola sozinha e acompanha a página. No celular, quem rola é a página. */}
            <div
              className={`flex flex-col md:sticky md:top-4 md:max-h-[calc(100dvh-2rem)] ${listOnly}`}
            >
              <div className="flex items-center justify-between gap-2 pr-2 pb-2">
                <div className="flex flex-col gap-0.5">
                  {heading}
                  <p className="flex items-center gap-1.5 text-muted text-sm">
                    {near && !far && <NearIcon className="size-4" />}
                    {near && !far && "ONGs a até 50 km de você, da mais perto para a mais longe."}
                    {far && "Ainda não temos ONGs a até 50 km de você. Veja as que já estão aqui:"}
                    {!near && (intro && results.length === ongs.length ? intro : count)}
                  </p>
                </div>
                <ShareButton title="esta busca" path={`?${queryOf({ q, where })}`} />
              </div>
              <OngList
                ongs={results}
                current={current.slug}
                onOpen={(slug) => navigate({ ...params, ong: slug })}
              />
            </div>
            <div ref={detail} className={`min-w-0 scroll-mt-4 ${detailOnly}`}>
              {selected && (
                <button
                  type="button"
                  onClick={() => navigate({ ...params, ong: "" })}
                  className="link mb-3 md:hidden"
                >
                  Voltar
                </button>
              )}
              {/* A key fecha o "Mostrar mais" quando a ONG muda. */}
              <OngDetail key={current.slug} ong={current} peers={peers} km={current.km} />
            </div>
          </div>
        </WithAds>
      )}
    </div>
  );
}
