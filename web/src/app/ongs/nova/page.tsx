"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { useState } from "react";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/Field";
import { createOng } from "./actions";

const optional = ["whatsapp", "description"];
const fields = [
  ["tradeName", "Nome da ONG"],
  ["cnpj", "CNPJ"],
  ["whatsapp", "WhatsApp com DDD (opcional)"],
  ["description", "Sobre a ONG (opcional)"],
  ["district", "Bairro"],
  ["city", "Cidade"],
  ["state", "UF"],
] as const;

export default function NewOng() {
  const [point, setPoint] = useState({ lat: "", lng: "" });
  const [error, setError] = useState("");

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <h1 className="font-semibold text-2xl">Cadastrar ONG</h1>
      <p>
        Já tem conta?{" "}
        <Link href="/entrar" className="link font-semibold text-accent-strong">
          Entrar
        </Link>
      </p>
      <ActionForm action={createOng} submit="Cadastrar">
        {fields.map(([name, label]) => (
          <Field key={name} name={name} label={label} isRequired={!optional.includes(name)} />
        ))}
        <input type="hidden" name="lat" value={point.lat} />
        <input type="hidden" name="lng" value={point.lng} />
        <Button
          variant="secondary"
          fullWidth
          onPress={() =>
            navigator.geolocation.getCurrentPosition(
              ({ coords }) => {
                setError("");
                setPoint({ lat: String(coords.latitude), lng: String(coords.longitude) });
              },
              () => setError("Não foi possível obter sua localização."),
            )
          }
        >
          {point.lat ? "Localização marcada ✓" : "Estou na ONG: usar minha localização"}
        </Button>
        {error && <p role="alert">{error}</p>}
        <Field name="email" type="email" label="E-mail para entrar" autoComplete="email" />
        <Field
          name="password"
          type="password"
          label="Senha (mínimo 8 caracteres)"
          minLength={8}
          maxLength={200}
          autoComplete="new-password"
        />
      </ActionForm>
    </div>
  );
}
