"use server";

import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { State } from "@/components/ActionForm";
import { currentOng } from "@/lib/auth";
import { withDb } from "@/lib/db";

export async function addAnimal(_: State, form: FormData): Promise<State> {
  const get = (name: string) => String(form.get(name) ?? "").trim();
  let saved = false;
  try {
    saved = await withDb(async (models) => {
      const ong = await currentOng(models);
      if (!ong) return false;
      await models.Animal.create({
        ongId: ong._id,
        name: get("name"),
        species: get("species") as "dog" | "cat" | "other", // o schema valida
        description: get("description"),
      });
      return true;
    });
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Não foi possível adicionar. Confira os dados." };
  }
  if (!saved) redirect("/entrar");
  revalidatePath("/painel");
  return { ok: true, message: "Animal adicionado." };
}

// Só esconde: apadrinhamentos antigos continuam apontando para o animal.
export async function removeAnimal(id: string) {
  if (!isValidObjectId(id)) return;
  await withDb(async (models) => {
    const ong = await currentOng(models);
    if (ong) await models.Animal.updateOne({ _id: id, ongId: ong._id }, { available: false });
  });
  revalidatePath("/painel");
}
