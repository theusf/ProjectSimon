"use client";

import { Button, Input, Label, TextField } from "@heroui/react";
import { startTransition, useActionState, useState } from "react";
import { createOng } from "./actions";

const fields = [
  ["tradeName", "Nome da ONG"],
  ["legalName", "Razão social"],
  ["cnpj", "CNPJ"],
  ["whatsapp", "WhatsApp com DDD"],
  ["description", "Sobre a ONG"],
  ["cep", "CEP"],
  ["street", "Rua"],
  ["number", "Número"],
  ["district", "Bairro"],
  ["city", "Cidade"],
  ["state", "UF"],
] as const;

export default function NewOng() {
  const [state, action, pending] = useActionState(createOng, { ok: false, message: "" });
  const [point, setPoint] = useState({ lat: "", lng: "" });

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        // onSubmit em vez de action: mantém o que foi digitado se o cadastro falhar.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <h1 className="font-bold text-2xl">Cadastrar ONG</h1>
      {fields.map(([name, label]) => (
        <TextField key={name} name={name} isRequired={name !== "description"}>
          <Label>{label}</Label>
          <Input />
        </TextField>
      ))}
      <input type="hidden" name="lat" value={point.lat} />
      <input type="hidden" name="lng" value={point.lng} />
      <Button
        variant="secondary"
        onPress={() =>
          navigator.geolocation.getCurrentPosition(({ coords }) =>
            setPoint({ lat: String(coords.latitude), lng: String(coords.longitude) }),
          )
        }
      >
        {point.lat ? "Localização marcada ✓" : "Estou na ONG: usar minha localização"}
      </Button>
      <Button type="submit" isPending={pending} isDisabled={state.ok}>
        Enviar
      </Button>
      <p role="status">{state.message}</p>
    </form>
  );
}
