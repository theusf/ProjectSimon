import type { ReactNode } from "react";
import { contactEmail } from "@/lib/site";

// Coluna de leitura: também usada nos artigos do blog.
export const textClass =
  "mx-auto flex max-w-2xl flex-col gap-4 py-4 [&_h2]:mt-2 [&_h2]:font-semibold [&_h2]:text-lg [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5";

// Página só de texto. `contact` diz o motivo para escrever, ligado ao assunto da página; some sem CONTACT_EMAIL.
export function TextPage({
  title,
  updated,
  contact,
  children,
}: {
  title: string;
  updated?: string;
  contact?: string;
  children: ReactNode;
}) {
  return (
    <article className={textClass}>
      <h1 className="typography--h3">{title}</h1>
      {children}
      {contact && contactEmail && (
        <>
          <h2>Fale conosco</h2>
          <p>
            {contact}, escreva para{" "}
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
