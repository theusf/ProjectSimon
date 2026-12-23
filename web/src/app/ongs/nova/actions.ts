"use server";

import { withDb } from "@/lib/db";

export type State = { ok: boolean; message: string };

export async function createOng(_: State, form: FormData): Promise<State> {
  const get = (name: string) => String(form.get(name) ?? "").trim();
  const digits = (name: string) => get(name).replace(/\D/g, "");
  if (!get("lat") || !get("lng")) return { ok: false, message: "Marque a localização da ONG." };

  try {
    // Campos escolhidos um a um: status e conta de pagamento nunca vêm do formulário.
    await withDb(({ Ong }) =>
      Ong.create({
        legalName: get("legalName"),
        tradeName: get("tradeName"),
        cnpj: digits("cnpj"),
        whatsapp: digits("whatsapp"),
        description: get("description"),
        address: {
          cep: digits("cep"),
          street: get("street"),
          number: get("number"),
          district: get("district"),
          city: get("city"),
          state: get("state"),
        },
        location: { type: "Point", coordinates: [Number(get("lng")), Number(get("lat"))] },
      }),
    );
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Não foi possível cadastrar. Confira CNPJ e WhatsApp." };
  }
  return { ok: true, message: "Cadastro enviado para aprovação." };
}
