import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Segurança ao doar e adotar",
  description: "Cuidados antes de doar para uma ONG, visitar um abrigo ou adotar um animal.",
  alternates: { canonical: "/seguranca" },
};

export default function Safety() {
  return (
    <TextPage
      title="Segurança ao doar e adotar"
      contact="Para informar um perfil suspeito ou o uso indevido do nome Padrinho"
    >
      <p>Alguns cuidados ajudam a evitar golpes e a proteger você e os animais.</p>
      <h2>Antes de doar</h2>
      <ul>
        <li>Confirme a chave Pix no site ou no Instagram oficial da ONG.</li>
        <li>
          Antes de concluir o pagamento, verifique se o nome do destinatário é o da ONG ou o de um
          responsável por ela.
        </li>
        <li>Desconfie de pedidos com urgência e de perfis criados recentemente.</li>
        <li>
          O Padrinho não recebe doações em nome das ONGs. O único Pix do Padrinho é o da página{" "}
          <Link href="/apoie" className="link text-accent-strong">
            Apoie o projeto
          </Link>
          , destinado aos custos do site.
        </li>
      </ul>
      <h2>Antes de visitar</h2>
      <ul>
        <li>Combine o dia e o horário com a ONG. Muitas não recebem visitas sem agendamento.</li>
        <li>Confirme o endereço pelos canais oficiais da ONG.</li>
      </ul>
      <h2>Antes de adotar</h2>
      <ul>
        <li>Pergunte sobre vacinas, castração e o estado de saúde do animal.</li>
        <li>Desconfie de cobranças antecipadas para reservar ou entregar um animal.</li>
      </ul>
      <h2>Em caso de maus-tratos</h2>
      <p>
        Maltratar animais é crime. Em uma emergência, ligue para a Polícia Militar, no 190. Nos
        demais casos, registre um boletim de ocorrência e guarde fotos, vídeos e o endereço. O
        Padrinho não recebe denúncias.
      </p>
    </TextPage>
  );
}
