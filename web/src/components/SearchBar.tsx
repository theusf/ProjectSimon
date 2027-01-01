"use client";

import { useEffect, useState } from "react";
import { isAllowed, locate, locateOnArrival, type Near } from "@/lib/location";
import { placeName } from "@/lib/place";
import { PinIcon, SearchIcon } from "./Icons";

// `onArrival`: recebe a localização logo ao abrir a página. Sem ela, nada é pedido antes da busca.
type Props = {
  q: string;
  where: string;
  onSearch: (params: { q: string; where: string }, near?: Near) => void;
  onArrival?: (near: Near) => void;
};

// Local vazio significa "perto de mim".
export function SearchBar({ q, where, onSearch, onArrival }: Props) {
  const [error, setError] = useState("");
  const [typing, setTyping] = useState(false);
  const [locating, setLocating] = useState(false);
  const [place, setPlace] = useState("");

  // Só ao montar: depois disso, quem decide é a busca da pessoa.
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda uma vez, ao abrir a página
  useEffect(() => {
    async function arrive() {
      const near = onArrival
        ? await locateOnArrival()
        : (await isAllowed()) && (await locate().catch(() => null));
      if (!near) return;
      onArrival?.(near);
      setPlace(await placeName(near.lat, near.lng));
    }
    arrive();
  }, []);

  async function search(form: FormData) {
    const q = String(form.get("q")).trim();
    const where = String(form.get("where")).trim();

    setError("");
    if (where) return onSearch({ q, where });
    setLocating(true);
    try {
      const near = await locate();
      onSearch({ q, where }, near);
      placeName(near.lat, near.lng).then(setPlace);
    } catch {
      setError("Não conseguimos sua localização. Digite um bairro ou uma cidade.");
      if (q) onSearch({ q, where });
    } finally {
      setLocating(false);
    }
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
          {/* data-clarity-mask: some da gravação de visitas o que revela onde a pessoa está. */}
          <label data-clarity-mask="true" className="flex min-w-0 flex-1 items-center gap-2 px-5">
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
