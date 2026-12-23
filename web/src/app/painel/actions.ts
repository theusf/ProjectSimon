"use server";

import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { State } from "@/components/ActionForm";
import { currentOng } from "@/lib/auth";
import { withDb } from "@/lib/db";
import { parseImage, parseInstagram, parseWebsite } from "@/lib/links";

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

export async function updateProfile(_: State, form: FormData): Promise<State> {
  const get = (name: string) => String(form.get(name) ?? "").trim();
  const website = get("website") ? parseWebsite(get("website")) : undefined;
  const instagram = get("instagram") ? parseInstagram(get("instagram")) : undefined;
  const logoUrl = get("logoUrl") ? parseImage(get("logoUrl")) : undefined;
  const photoUrl = get("photoUrl") ? parseImage(get("photoUrl")) : undefined;
  if (logoUrl === null || photoUrl === null) {
    return { ok: false, message: "Os links das imagens precisam começar com https." };
  }
  if (website === null) return { ok: false, message: "Confira o site." };
  if (instagram === null) return { ok: false, message: "Confira o Instagram." };

  let saved = false;
  try {
    saved = await withDb(async (models) => {
      const ong = await currentOng(models);
      if (!ong) return false;
      // Campo vazio vira undefined, e o mongoose o remove do documento.
      ong.set({
        description: get("description") || undefined,
        since: get("since") || undefined,
        "address.street": get("street") || undefined,
        "address.number": get("number") || undefined,
        visitInfo: get("visitInfo") || undefined,
        website,
        logoUrl,
        photoUrl,
        instagram,
        whatsapp: get("whatsapp").replace(/\D/g, "") || undefined,
      });
      await ong.save();
      return true;
    });
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Não foi possível salvar. Confira o ano e o WhatsApp." };
  }
  redirect(saved ? "/painel" : "/entrar");
}
