"use client";

import { Button } from "@heroui/react";
import { useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copiado");
    } catch {
      setMessage("Não deu para copiar");
    }
    setTimeout(() => setMessage(""), 2_000);
  }

  return (
    <Button variant="outline" onPress={copy}>
      <span aria-live="polite">{message || label}</span>
    </Button>
  );
}
