import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { TextPage } from "@/components/TextPage";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com o Padrinho por e-mail para indicar uma ONG de animais, corrigir ou remover um perfil ou tirar dúvidas.",
  alternates: { canonical: "/contato" },
};

// Cada assunto abre o e-mail já com o título e o que precisamos saber.
const topics = [
  {
    title: "Indicar uma ONG",
    subject: "Indicar uma ONG",
    body: "Nome da ONG:\nCidade:\nInstagram ou site:\n",
  },
  {
    title: "Corrigir ou remover o perfil de uma ONG",
    subject: "Corrigir ou remover uma ONG",
    body: "Nome da ONG:\nO que mudar:\nVocê faz parte da ONG?\n",
  },
  { title: "Falar sobre meus dados", subject: "Meus dados", body: "" },
  { title: "Enviar dúvida, sugestão ou outro assunto", subject: "Contato pelo site", body: "" },
];

export default function Contact() {
  if (!contactEmail) notFound();
  return (
    <TextPage title="Contato">
      <p>Fale conosco por e-mail:</p>
      <p className="break-words font-semibold text-xl">{contactEmail}</p>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${contactEmail}`} className="button button--primary">
          Enviar e-mail
        </a>
        <CopyButton text={contactEmail} label="Copiar e-mail" />
      </div>
      <h2>Escolha o assunto</h2>
      <ul>
        {topics.map(({ title, subject, body }) => (
          <li key={title}>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${body && `&body=${encodeURIComponent(body)}`}`}
              className="link text-accent-strong"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
      <h2>Contato com as ONGs</h2>
      <p>
        Para adotar, doar ou ser voluntário, fale diretamente com a ONG. Os contatos estão na página
        de cada uma:{" "}
        <Link href="/" className="link text-accent-strong">
          buscar ONGs
        </Link>
        .
      </p>
    </TextPage>
  );
}
