"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function NearMeButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);

  function locate() {
    setError("");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        // ~100 m de precisão: suficiente para a busca e expõe menos a localização na URL.
        router.push(`/?lat=${coords.latitude.toFixed(3)}&lng=${coords.longitude.toFixed(3)}`);
      },
      () => {
        setLocating(false);
        setError("Não foi possível obter sua localização. Libere o acesso ou busque por bairro.");
      },
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl text-center">
      <Button size="lg" fullWidth isPending={locating} onPress={locate}>
        {locating ? "Localizando…" : "Buscar ONGs perto de mim"}
      </Button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
