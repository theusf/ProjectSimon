"use server";

import { redirect } from "next/navigation";
import type { State } from "@/components/ActionForm";
import { hashPassword, startSession } from "@/lib/auth";
import { withDb } from "@/lib/db";

const fail = (message: string): State => ({ ok: false, message });

export async function createOng(_: State, form: FormData): Promise<State> {
  const get = (name: string) => String(form.get(name) ?? "").trim();
  const digits = (name: string) => get(name).replace(/\D/g, "");
  const email = get("email").toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!get("lat") || !get("lng")) return fail("Marque a localização da ONG.");
  if (!get("district")) return fail("Informe o bairro.");
  if (digits("cnpj").length !== 14) return fail("Confira o CNPJ.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail("Confira o e-mail.");
  if (password.length < 8 || password.length > 200)
    return fail("Use uma senha de 8 a 200 caracteres.");

  let error: string | null;
  try {
    error = await withDb(async (models) => {
      const { User, Ong } = models;
      // Campos escolhidos um a um: status e conta de pagamento nunca vêm do formulário.
      const ong = new Ong({
        tradeName: get("tradeName"),
        cnpj: digits("cnpj"),
        whatsapp: digits("whatsapp") || undefined,
        description: get("description"),
        address: {
          district: get("district"),
          city: get("city"),
          state: get("state"),
        },
        location: { type: "Point", coordinates: [Number(get("lng")), Number(get("lat"))] },
      });
      const user = new User({
        name: get("tradeName"),
        email,
        passwordHash: await hashPassword(password),
        role: "ong",
      });
      ong.ownerId = user._id;
      await ong.validate();
      if (await User.exists({ email })) return "Este e-mail já tem conta. Use Entrar.";
      if (await Ong.exists({ cnpj: ong.cnpj })) return "Este CNPJ já está cadastrado.";

      await user.save();
      try {
        await ong.save();
      } catch (cause) {
        await User.deleteOne({ _id: user._id }); // não deixa conta sem ONG
        throw cause;
      }
      await startSession(models, user._id);
      return null;
    });
  } catch (cause) {
    console.error(cause);
    return fail("Não foi possível cadastrar. Confira CNPJ, WhatsApp e UF.");
  }
  if (error) return fail(error);
  redirect("/painel");
}
