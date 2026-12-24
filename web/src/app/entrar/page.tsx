import Link from "next/link";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/Field";
import { login } from "./actions";

export default function Login() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <h1 className="font-semibold text-2xl">Área da ONG</h1>
      <ActionForm action={login} submit="Entrar">
        <Field name="email" type="email" label="E-mail" autoComplete="email" />
        <Field name="password" type="password" label="Senha" autoComplete="current-password" />
      </ActionForm>
      <p>
        Ainda não tem conta?{" "}
        <Link href="/ongs/nova" className="link font-semibold text-accent-strong">
          Cadastrar ONG
        </Link>
      </p>
    </div>
  );
}
