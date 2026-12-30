import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "O que o Padrinho faz, de onde vêm as informações das ONGs e os limites do site.",
  alternates: { canonical: "/termos" },
};

export default function Terms() {
  return (
    <TextPage title="Termos de uso" updated="30 de dezembro de 2026">
      <p>Ao usar o Padrinho, você concorda com estes termos.</p>
      <h2>O que o Padrinho faz</h2>
      <p>
        Reunimos informações sobre ONGs de proteção animal para facilitar a busca. O uso é gratuito.
        Não recebemos doações para as ONGs, não intermediamos adoções e não falamos em nome delas.
      </p>
      <h2>Apoio ao projeto</h2>
      <p>
        O Pix da página{" "}
        <Link href="/apoie" className="link text-accent-strong">
          Apoie o projeto
        </Link>{" "}
        paga os custos do Padrinho, como o domínio e o registro da marca, e não é repassado a ONGs.
        É voluntário e não dá nada em troca.
      </p>
      <h2>Informações das ONGs</h2>
      <p>
        Os dados vêm de fontes públicas, como o site e as redes sociais da ONG, ou dela mesma.
        Aparecer aqui não significa parceria nem recomendação. As informações podem estar
        desatualizadas, então confirme com a ONG antes de visitar, doar ou adotar.
      </p>
      <h2>Nomes, logos e fotos</h2>
      <p>
        Pertencem às ONGs ou aos seus autores e aparecem só para identificar cada uma. A ONG pode
        pedir a correção ou a remoção do perfil, do logo ou das fotos.
      </p>
      <h2>Direitos do Padrinho</h2>
      <p>
        O nome Padrinho, os textos, o visual e o código do site têm todos os direitos reservados. Só
        podem ser copiados ou usados em outro projeto com autorização. Compartilhar links do site é
        livre.
      </p>
      <h2>Contas de ONGs</h2>
      <p>
        Só quem representa a ONG pode cadastrá-la, com informações verdadeiras. Podemos recusar ou
        remover perfis falsos, enganosos ou ilegais.
      </p>
      <h2>Responsabilidades</h2>
      <p>
        Cada ONG responde pelo que faz e pelo que combina com você. Links levam a sites que não
        controlamos. O site pode ter erros ou sair do ar. Nada aqui tira direitos que a lei garante
        a você.
      </p>
      <h2>Seus dados e mudanças</h2>
      <p>
        O uso de dados está na página{" "}
        <Link href="/privacidade" className="link text-accent-strong">
          Privacidade
        </Link>
        . Se estes termos mudarem, a data abaixo muda junto. Vale a lei brasileira.
      </p>
    </TextPage>
  );
}
