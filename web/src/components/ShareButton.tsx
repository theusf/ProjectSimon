"use client";

import { useState } from "react";
import { CheckIcon, ShareIcon } from "./Icons";

// `path` é relativo à página atual: "/ongs/gaar-campinas" ou "?q=gato".
type Props = { title: string; path: string; className?: string };

// No celular abre o compartilhar do aparelho; no computador copia o link.
export function ShareButton({ title, path, className = "" }: Props) {
  const [message, setMessage] = useState("");

  function notify(text: string) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2_000);
  }

  async function share() {
    const url = new URL(path, window.location.href).href.replace(/\?$/, "");
    const touch = window.matchMedia("(pointer: coarse)").matches;
    try {
      if (touch && navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      notify("Link copiado");
    } catch (error) {
      // Fechar o compartilhar do aparelho também cai aqui, e não é um erro.
      if (error instanceof DOMException && error.name === "AbortError") return;
      notify("Não deu para copiar");
    }
  }

  return (
    <span className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={share}
        aria-label={`Compartilhar ${title}`}
        title="Compartilhar"
        className="grid size-9 place-items-center rounded-lg text-muted hover:bg-neutral-100 hover:text-foreground"
      >
        {message === "Link copiado" ? (
          <CheckIcon className="size-4" />
        ) : (
          <ShareIcon className="size-4" />
        )}
      </button>
      <span
        role="status"
        className="absolute top-1/2 right-full z-10 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-2 text-sm text-white"
      >
        {message}
      </span>
    </span>
  );
}
