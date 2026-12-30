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
    <TextPage
      title="Termos de uso"
      updated="30 de dezembro de 2026"
      contact="Para corrigir ou remover o perfil de uma ONG ou tirar dúvidas sobre estes termos"
    >
      <p>Ao usar o Padrinho, você concorda com estes termos.</p>
      <h2>O serviço</h2>
      <p>
        O Padrinho reúne informações sobre ONGs de proteção animal para facilitar a busca. O uso é
        gratuito. Não recebemos doações em nome das ONGs, não intermediamos adoções e não
        representamos as ONGs listadas.
      </p>
      <h2>Informações das ONGs</h2>
      <p>
        Os dados vêm de fontes públicas, como o site e as redes sociais da ONG, ou são fornecidos
        por ela. A presença no site não indica parceria nem recomendação. As informações podem estar
        desatualizadas: confirme com a ONG antes de visitar, doar ou adotar.
      </p>
      <h2>Nomes, logos e fotos das ONGs</h2>
      <p>
        Pertencem às ONGs ou aos respectivos autores e são exibidos somente para identificar cada
        uma. A ONG pode solicitar a correção ou a remoção do perfil, do logo ou das fotos.
      </p>
      <h2>Contas de ONGs</h2>
      <p>
        O cadastro deve ser feito por um representante da ONG, com informações verdadeiras. Podemos
        recusar ou remover perfis falsos, enganosos ou ilegais.
      </p>
      <h2>Apoio ao projeto</h2>
      <p>
        O valor recebido por Pix na página{" "}
        <Link href="/apoie" className="link text-accent-strong">
          Apoie o projeto
        </Link>{" "}
        é destinado aos custos do Padrinho, como o domínio e o registro da marca, e não é repassado
        às ONGs. O apoio é voluntário.
      </p>
      <h2>Propriedade intelectual</h2>
      <p>
        O nome Padrinho, os textos, o visual e o código do site têm todos os direitos reservados. A
        cópia ou o uso em outros projetos depende de autorização. O compartilhamento de links é
        livre.
      </p>
      <h2>Responsabilidades</h2>
      <p>
        Cada ONG é responsável por suas atividades e pelos compromissos que assume com você. Os
        links externos levam a sites que não controlamos. O Padrinho pode conter erros ou ficar
        indisponível. Estes termos não limitam direitos garantidos por lei.
      </p>
      <h2>Privacidade</h2>
      <p>
        O tratamento de dados pessoais está descrito na página{" "}
        <Link href="/privacidade" className="link text-accent-strong">
          Privacidade
        </Link>
        .
      </p>
      <h2>Alterações e lei aplicável</h2>
      <p>
        Estes termos podem ser alterados, e a data da última atualização aparece no fim da página.
        Aplica-se a lei brasileira.
      </p>
    </TextPage>
  );
}
