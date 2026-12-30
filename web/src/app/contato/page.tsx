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
  { title: "Dúvida, sugestão ou outro assunto", subject: "Contato pelo site", body: "" },
];

export default function Contact() {
  if (!contactEmail) notFound();
  return (
    <TextPage title="Contato" showContact={false}>
      <p>Escreva para a gente por e-mail:</p>
      <p className="break-words font-semibold text-xl">{contactEmail}</p>
      <div className="flex flex-wrap gap-3">
        <a href={`mailto:${contactEmail}`} className="button button--primary">
          Enviar e-mail
        </a>
        <CopyButton text={contactEmail} label="Copiar e-mail" />
      </div>
      <h2>Qual é o assunto?</h2>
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
      <h2>Quer adotar, doar ou ser voluntário?</h2>
      <p>
        Fale direto com a ONG. Os contatos estão na página de cada uma:{" "}
        <Link href="/" className="link text-accent-strong">
          encontre uma perto de você
        </Link>
        .
      </p>
      <h2>Viu maus-tratos?</h2>
      <p>
        O Padrinho não recebe denúncias. Se estiver acontecendo agora, ligue 190.{" "}
        <Link href="/seguranca" className="link text-accent-strong">
          Veja o que fazer
        </Link>
        .
      </p>
    </TextPage>
  );
}
