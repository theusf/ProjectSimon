"use client";

import { useEffect, useState } from "react";
import { placeName } from "@/lib/place";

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
        className="flex flex-wrap gap-px overflow-hidden rounded-2xl border border-neutral-300 bg-neutral-300 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          search(new FormData(event.currentTarget));
        }}
      >
        <input
          name="q"
          defaultValue={q}
          aria-label="Nome da ONG"
          placeholder="Encontre uma ONG"
          className="min-w-0 flex-1 basis-56 bg-white px-5 py-3"
        />
        <label className="group flex min-w-0 flex-1 basis-56 items-center gap-2 bg-white px-5 focus-within:bg-neutral-100">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-5 shrink-0 text-green-800"
            aria-hidden="true"
          >
            <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
          </svg>
          <span className="hidden shrink-0 group-has-[:placeholder-shown:not(:focus)]:inline">
            Perto de mim
          </span>
          <input
            name="where"
            defaultValue={where}
            aria-label="Local: deixe vazio para buscar perto de você, ou digite um bairro ou cidade"
            placeholder={typing ? "Bairro ou cidade" : place || " "}
            onFocus={() => setTyping(true)}
            onBlur={() => setTyping(false)}
            className="min-w-0 flex-1 bg-transparent py-3 text-ellipsis outline-none placeholder:text-neutral-500"
          />
        </label>
        <button
          type="submit"
          disabled={locating}
          className="grow bg-green-800 px-6 py-3 font-semibold text-white sm:grow-0"
        >
          {locating ? "Localizando…" : "Buscar"}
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
