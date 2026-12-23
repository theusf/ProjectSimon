"use server";

import { redirect } from "next/navigation";
import type { State } from "@/components/ActionForm";
import { endSession, startSession, verifyPassword } from "@/lib/auth";
import { withDb } from "@/lib/db";

export async function login(_: State, form: FormData): Promise<State> {
  const email = String(form.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") ?? "").slice(0, 200);
  let ok = false;
  try {
    ok = await withDb(async (models) => {
      const user = await models.User.findOne({ email }).select("+passwordHash");
      if (!user || !(await verifyPassword(password, user.passwordHash))) return false;
      await startSession(models, user._id);
      return true;
    });
  } catch (error) {
    console.error(error);
    return { ok: false, message: "Não foi possível entrar agora. Tente de novo." };
  }
  if (!ok) return { ok: false, message: "E-mail ou senha incorretos." };
  redirect("/painel");
}

export async function logout() {
  await withDb(endSession);
  redirect("/");
}
