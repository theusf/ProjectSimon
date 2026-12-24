import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/Field";
import { currentOng, hasSession } from "@/lib/auth";
import { withDb } from "@/lib/db";
import { speciesLabels } from "@/lib/species";
import { logout } from "../entrar/actions";
import { addAnimal, removeAnimal } from "./actions";

export const dynamic = "force-dynamic";

const status = {
  pending: "Cadastro em análise. Você já pode adicionar os animais.",
  approved: "Sua ONG está aprovada. Mudanças no perfil aparecem na próxima atualização do site.",
  rejected: "Cadastro não aprovado.",
};

export default async function Panel() {
  if (!(await hasSession())) redirect("/entrar");
  const data = await withDb(async (models) => {
    const ong = await currentOng(models);
    if (!ong) return null;
    const animals = await models.Animal.find({ ongId: ong._id, available: true }).sort({ name: 1 });
    return { ong, animals };
  });
  if (!data) redirect("/entrar");
  const { ong, animals } = data;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6">
      <div>
        <h1 className="font-semibold text-2xl">{ong.tradeName}</h1>
        <p>{status[ong.status]}</p>
        <Link href="/painel/perfil" className="link font-semibold text-accent-strong">
          Editar perfil
        </Link>
      </div>
      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-lg">Adicionar animal</h2>
        <ActionForm action={addAnimal} submit="Adicionar">
          <Field name="name" label="Nome" maxLength={60} />
          <label className="flex flex-col gap-1 font-medium text-sm">
            Espécie
            <select name="species" className="rounded-xl border bg-white p-2.5 text-base">
              {Object.entries(speciesLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <Field
            name="description"
            label="Uma frase sobre ele (opcional)"
            maxLength={200}
            isRequired={false}
          />
        </ActionForm>
      </section>
      <section>
        <h2 className="font-semibold text-lg">Animais ({animals.length})</h2>
        <ul>
          {animals.map((animal) => (
            <li key={animal.id} className="flex items-center justify-between border-b py-3">
              <span>
                <b className="font-semibold">{animal.name}</b> · {speciesLabels[animal.species]}
              </span>
              <form action={removeAnimal.bind(null, animal.id)}>
                <button type="submit" aria-label={`Remover ${animal.name}`} className="link">
                  Remover
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
      <form action={logout}>
        <button type="submit" className="link">
          Sair
        </button>
      </form>
    </div>
  );
}
