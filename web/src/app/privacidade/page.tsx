import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { showForOngs } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Como o Padrinho trata sua localização e seus dados. Não precisa de conta para buscar ONGs.",
  alternates: { canonical: "/privacidade" },
};

export default function Privacy() {
  return (
    <TextPage title="Privacidade" updated="30 de dezembro de 2026">
      <p>Você não precisa de conta para buscar ONGs, e nós não vendemos dados.</p>
      <h2>Sua localização</h2>
      <p>
        Na primeira visita e ao buscar “Perto de mim”, o navegador pede sua permissão. A distância é
        calculada no seu aparelho, e nós não guardamos sua localização. Ela aparece arredondada no
        endereço da página, então quem receber esse endereço copiado do navegador pode ver a sua
        região. Os botões de compartilhar tiram a localização do link.
      </p>
      <p>
        Para mostrar seu endereço aproximado na busca, o navegador envia essa localização
        arredondada ao serviço BigDataCloud, que também recebe seu endereço IP. Se você já deu a
        permissão, isso acontece ao abrir a página. Você pode retirar a permissão nas configurações
        do navegador e buscar pela cidade.
      </p>
      <h2>O que fica no seu aparelho</h2>
      <p>
        O navegador guarda apenas um aviso de que já pedimos sua localização, para não pedir de
        novo. O único cookie nosso mantém a ONG conectada à conta dela.
      </p>
      <h2>Hospedagem e outros sites</h2>
      <p>
        O site fica na Cloudflare, que recebe dados técnicos de cada acesso, como o endereço IP e a
        página aberta, para entregar e proteger o site. Ela pode tratar esses dados fora do Brasil.
      </p>
      <p>
        Para saber quantas visitas o site recebe, usamos o Cloudflare Web Analytics, que não usa
        cookies. Ele recebe dados como a página aberta, o site de onde você veio, o país, o
        navegador e o tipo de aparelho. Nós vemos só os totais, e a Cloudflare informa que não
        registra a parte do endereço onde fica sua localização arredondada.
      </p>
      <p>
        Alguns logos e fotos são carregados do site da ONG ou de onde ela os hospeda, que também
        recebe seu endereço IP. Links para mapa, redes sociais e WhatsApp seguem as regras desses
        serviços.
      </p>
      <h2>Se você apoiar o projeto</h2>
      <p>
        O Pix é feito no app do seu banco. Nós vemos o que aparece no extrato, como seu nome, o
        valor e a mensagem, e não publicamos esses dados.
      </p>
      {showForOngs && (
        <>
          <h2>Se a sua ONG quiser participar</h2>
          <p>
            Usamos o que você escrever no e-mail, como seu nome, o da ONG e seus contatos, só para
            conversar sobre o apadrinhamento. Você pode pedir para apagarmos a mensagem.
          </p>
        </>
      )}
      <h2>Contas de ONGs</h2>
      <p>
        Guardamos o e-mail e os dados que a ONG informa no cadastro, enquanto a conta existir. A
        senha não chega até nós: só um código calculado a partir dela.
      </p>
      <h2>Informações das ONGs</h2>
      <p>
        Os dados vêm da própria ONG ou de fontes públicas, como o site dela, e servem para as
        pessoas encontrarem e ajudarem a ONG.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para ver, corrigir ou apagar
        seus dados, saber com quem foram compartilhados e se opor ao uso deles. Também pode reclamar
        à ANPD, a autoridade brasileira de proteção de dados.
      </p>
      <h2>Anúncios</h2>
      <p>
        Hoje não temos anúncios de verdade no site. Antes de isso mudar, esta página vai explicar
        quais dados eles usam e como recusar.
      </p>
    </TextPage>
  );
}
