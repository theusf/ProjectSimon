import type { ReactNode } from "react";
import { contactEmail } from "@/lib/site";

// Página só de texto. O contato fecha todas elas e some enquanto não houver CONTACT_EMAIL.
export function TextPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-4 py-4 [&_h2]:mt-2 [&_h2]:font-semibold [&_h2]:text-lg [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
      <h1 className="font-semibold text-2xl">{title}</h1>
      {children}
      {contactEmail && (
        <>
          <h2>Fale com a gente</h2>
          <p>
            Para corrigir ou remover o perfil de uma ONG, falar sobre seus dados ou tirar dúvidas,
            escreva para{" "}
            <a href={`mailto:${contactEmail}`} className="link break-words text-accent-strong">
              {contactEmail}
            </a>
            .
          </p>
        </>
      )}
      {updated && <p className="text-muted text-sm">Atualizado em {updated}.</p>}
    </article>
  );
}
