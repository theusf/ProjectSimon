"use client";

import { useEffect, useState } from "react";
import { placeName } from "@/lib/place";
import { PinIcon, SearchIcon } from "./Icons";

// ~100 m de precisão: suficiente para a busca e expõe menos a localização se o link for compartilhado.
const round = ({ coords }: GeolocationPosition) => ({
  lat: coords.latitude.toFixed(3),
  lng: coords.longitude.toFixed(3),
});

// Local vazio significa "perto de mim": a permissão de localização só é pedida ao buscar.
type Props = { q: string; where: string; onSearch: (params: Record<string, string>) => void };

export function SearchBar({ q, where, onSearch }: Props) {
  const [error, setError] = useState("");
  const [typing, setTyping] = useState(false);
  const [locating, setLocating] = useState(false);
  const [place, setPlace] = useState("");

  // Quem já deu a permissão antes vê o endereço ao abrir a página, sem nenhum aviso do navegador.
  useEffect(() => {
    navigator.permissions
      ?.query({ name: "geolocation" })
      .then(({ state }) => {
        if (state !== "granted") return;
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { lat, lng } = round(position);
            setPlace(await placeName(lat, lng));
          },
          () => {},
          { timeout: 10_000, maximumAge: 60_000 },
        );
      })
      .catch(() => {});
  }, []);

  function search(form: FormData) {
    const q = String(form.get("q")).trim();
    const where = String(form.get("where")).trim();
    const go = (params: Record<string, string>) => onSearch({ q, ...params });

    setError("");
    if (where) return go({ where });
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const near = round(position);
        setLocating(false);
        go(near);
        placeName(near.lat, near.lng).then(setPlace);
      },
      () => {
        setLocating(false);
        setError("Não conseguimos sua localização. Digite um bairro ou uma cidade.");
        if (q) go({});
      },
      { timeout: 10_000, maximumAge: 60_000 },
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <form
        className="flex items-center rounded-3xl border bg-white pr-1.5 focus-within:border-muted sm:rounded-full"
        onSubmit={(event) => {
          event.preventDefault();
          search(new FormData(event.currentTarget));
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col divide-y sm:flex-row sm:divide-x sm:divide-y-0">
          <input
            name="q"
            defaultValue={q}
            aria-label="Nome da ONG"
            placeholder="Encontre uma ONG"
            className="min-w-0 flex-1 bg-transparent px-5 py-3 outline-none placeholder:text-muted"
          />
          <label className="flex min-w-0 flex-1 items-center gap-2 px-5">
            <PinIcon className="size-5 text-muted" />
            <input
              name="where"
              defaultValue={where}
              aria-label="Local: deixe vazio para buscar perto de você, ou digite um bairro ou cidade"
              placeholder={typing ? "Bairro ou cidade" : place || "Perto de mim"}
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
              className="min-w-0 flex-1 bg-transparent py-3 text-ellipsis outline-none placeholder:text-muted"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={locating}
          aria-label={locating ? "Localizando" : "Buscar"}
          title="Buscar"
          className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-neutral-100 hover:text-foreground"
        >
          <SearchIcon className={locating ? "size-5 animate-pulse" : "size-5"} />
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-center">
          {error}
        </p>
      )}
    </div>
  );
}
