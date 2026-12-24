"use client";

import { useSearchParams } from "next/navigation";
import type { MouseEvent } from "react";
import type { PublicOng } from "@/lib/ongs";
import { searchOngs } from "@/lib/search";
import { formatKm } from "@/lib/text";
import { NearIcon } from "./Icons";
import { OngDetail } from "./OngDetail";
import { OngLogo } from "./OngLogo";
import { SearchBar } from "./SearchBar";
import { SearchHero } from "./SearchHero";
import { WithAds } from "./WithAds";

type Params = Record<string, string>;
type Props = { ongs: PublicOng[]; title: string; intro?: string };

// O Next mantém useSearchParams em dia com o pushState, sem buscar nada no servidor.
function navigate(params: Params) {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value));
  window.history.pushState(null, "", `${window.location.pathname}?${query}`);
}

export function Directory(props: Props) {
  return <DirectoryView {...props} params={Object.fromEntries(useSearchParams())} />;
}

export function DirectoryView({ ongs, title, intro, params }: Props & { params: Params }) {
  const { q = "", where = "", lat, lng, ong: selected } = params;
  const point = { lat: Number(lat), lng: Number(lng) };
  const near = lat && lng && Number.isFinite(point.lat + point.lng) ? point : undefined;
  const nearby = searchOngs(ongs, q, where, near);
  const far = near && nearby.length === 0;
  const results = far ? searchOngs(ongs, q, where) : nearby;
  const current = results.find((ong) => ong.slug === selected) ?? results[0];

  function open(event: MouseEvent, slug: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    navigate({ ...params, ong: slug });
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchHero title={title} intro={intro}>
        <SearchBar key={where} q={q} where={where} onSearch={navigate} />
      </SearchHero>
      {near && !far && (
        <p className="flex items-center gap-1.5 text-muted text-sm">
          <NearIcon className="size-4" />
          ONGs a até 50 km de você, da mais perto para a mais longe.
        </p>
      )}
      {far && results.length > 0 && (
        <p>Ainda não temos ONGs a até 50 km de você. Veja as que já estão aqui:</p>
      )}
      {results.length === 0 && <p>Nenhuma ONG encontrada.</p>}
      {current && (
        <WithAds>
          <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr]">
            <ul className={selected ? "hidden md:block" : ""}>
              {results.map((ong) => (
                <li key={ong.slug}>
                  <a
                    href={`/ongs/${ong.slug}`}
                    onClick={(event) => open(event, ong.slug)}
                    aria-current={ong.slug === current.slug ? "true" : undefined}
                    className="flex items-center gap-3 border-b p-4 aria-[current]:rounded-xl aria-[current]:border aria-[current]:border-accent aria-[current]:bg-accent-soft"
                  >
                    <OngLogo name={ong.name} src={ong.logo} />
                    <span>
                      <b className="font-semibold">{ong.name}</b>
                      <span className="block text-muted text-sm">
                        {[ong.district, ong.city].filter(Boolean).join(", ")}
                        {ong.km !== null && ` · ${formatKm(ong.km)}`}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className={selected ? "" : "hidden md:block"}>
              {selected && (
                <button
                  type="button"
                  onClick={() => navigate({ ...params, ong: "" })}
                  className="link mb-3 md:hidden"
                >
                  Voltar
                </button>
              )}
              <OngDetail ong={current} km={current.km} />
            </div>
          </div>
        </WithAds>
      )}
    </div>
  );
}
