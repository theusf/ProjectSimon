import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/Field";
import { currentOng, hasSession } from "@/lib/auth";
import { withDb } from "@/lib/db";
import { updateProfile } from "../actions";

export const dynamic = "force-dynamic";

export default async function Profile() {
  if (!(await hasSession())) redirect("/entrar");
  const ong = await withDb(currentOng);
  if (!ong) redirect("/entrar");

  const fields = [
    ["logoUrl", "Link do logo (versão para fundo branco)", ong.logoUrl, 500],
    ["photoUrl", "Link da foto de capa", ong.photoUrl, 500],
    ["description", "Sobre a ONG", ong.description, 1000],
    ["since", "Ano em que começou", ong.since, 4],
    ["street", "Rua", ong.address?.street, 120],
    ["number", "Número", ong.address?.number, 20],
    ["visitInfo", "Quando visitar (dias, horários, feiras)", ong.visitInfo, 200],
    ["website", "Site", ong.website, 200],
    ["instagram", "Instagram", ong.instagram, 100],
    ["whatsapp", "WhatsApp com DDD", ong.whatsapp, 20],
  ] as const;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <Link href="/painel" className="underline">
        Voltar
      </Link>
      <h1 className="font-bold text-2xl">Editar perfil</h1>
      <p>Tudo aqui é opcional e aparece na página pública da ONG.</p>
      <ActionForm action={updateProfile} submit="Salvar">
        {fields.map(([name, label, value, maxLength]) => (
          <Field
            key={name}
            name={name}
            label={label}
            defaultValue={value ? String(value) : ""}
            maxLength={maxLength}
            isRequired={false}
            multiline={name === "description"}
          />
        ))}
      </ActionForm>
    </div>
  );
}
