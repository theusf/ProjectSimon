"use client";

import { useState } from "react";

// Curta o bastante para caber em poucas linhas: não vale esconder nada.
const SHORT = 220;

export function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(text.length <= SHORT);
  return (
    <div>
      <p className={open ? "whitespace-pre-line" : "line-clamp-3"}>{text}</p>
      {text.length > SHORT && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-1 font-semibold text-accent-strong"
        >
          {open ? "Mostrar menos" : "Mostrar mais"}
        </button>
      )}
    </div>
  );
}
