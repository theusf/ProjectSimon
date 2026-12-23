"use client";

import { Button } from "@heroui/react";
import { type ReactNode, startTransition, useActionState, useEffect, useRef } from "react";
import { derivePassword } from "@/lib/password";

export type State = { ok: boolean; message: string };

export function ActionForm({
  action,
  submit,
  children,
}: {
  action: (state: State, form: FormData) => Promise<State>;
  submit: string;
  children: ReactNode;
}) {
  const [state, run, pending] = useActionState(action, { ok: false, message: "" });
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) form.current?.reset();
  }, [state]);

  return (
    <form
      ref={form}
      method="post" // se o JavaScript falhar, a senha não vai parar na URL
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        // onSubmit em vez de action: mantém o que foi digitado se o envio falhar.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
          const password = data.get("password");
          if (password) {
            data.set("password", await derivePassword(String(data.get("email")), String(password)));
          }
          startTransition(() => run(data));
        });
      }}
    >
      {children}
      <Button type="submit" fullWidth isPending={pending}>
        {submit}
      </Button>
      <p role="status">{state.message}</p>
    </form>
  );
}
