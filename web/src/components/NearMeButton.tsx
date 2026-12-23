"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function NearMeButton() {
  const router = useRouter();
  const [error, setError] = useState("");

  function locate() {
    setError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        // ~100 m de precisão: suficiente para a busca e expõe menos a localização na URL.
        router.push(`/?lat=${coords.latitude.toFixed(3)}&lng=${coords.longitude.toFixed(3)}`);
      },
      () => setError("Não foi possível obter sua localização."),
    );
  }

  return (
    <>
      <Button fullWidth onPress={locate}>
        Buscar ONGs perto de mim
      </Button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
