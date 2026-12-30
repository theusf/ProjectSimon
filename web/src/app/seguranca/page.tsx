import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Segurança ao doar e adotar",
  description: "Cuidados antes de doar, visitar ou adotar, e o que fazer ao ver maus-tratos.",
  alternates: { canonical: "/seguranca" },
};

export default function Safety() {
  return (
    <TextPage title="Segurança">
      <h2>Antes de doar</h2>
      <ul>
        <li>
          O Padrinho não recebe doações para ONGs ou animais. Só pedimos Pix para os custos do site,
          na página{" "}
          <Link href="/apoie" className="link text-accent-strong">
            Apoie o projeto
          </Link>
          . Qualquer outro pedido em nosso nome é falso.
        </li>
        <li>Confirme a chave Pix no site ou no Instagram oficial da ONG.</li>
        <li>Antes de concluir, confira se o nome de quem recebe é o da ONG ou de alguém dela.</li>
        <li>Desconfie de pressa e de perfis recém-criados.</li>
      </ul>
      <h2>Antes de visitar ou adotar</h2>
      <ul>
        <li>Combine o dia e o horário com a ONG. Muitas não recebem visitas sem aviso.</li>
        <li>Pergunte sobre vacinas, castração e a saúde do animal.</li>
        <li>Desconfie de quem cobra adiantado para reservar ou entregar um animal.</li>
      </ul>
      <h2>O que fazer ao ver maus-tratos?</h2>
      <p>
        Maltratar animais é crime. Se estiver acontecendo agora, ligue 190. Se já passou, registre
        um boletim de ocorrência e guarde fotos, vídeos e o endereço. O Padrinho não recebe
        denúncias.
      </p>
      <h2>No site</h2>
      <ul>
        <li>Para buscar ONGs, não pedimos conta, senha nem dados de pagamento.</li>
        <li>Sua localização é usada para calcular a distância, e nós não a guardamos.</li>
        <li>
          As senhas das contas de ONGs não chegam até nós, só um código calculado a partir delas.
        </li>
      </ul>
    </TextPage>
  );
}
