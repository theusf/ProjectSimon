import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { clarityId } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Como o Padrinho trata sua localização e seus dados. A busca de ONGs não exige cadastro.",
  alternates: { canonical: "/privacidade" },
};

export default function Privacy() {
  return (
    <TextPage
      title="Privacidade"
      updated="1º de janeiro de 2027"
      contact="Para exercer seus direitos ou tirar dúvidas sobre seus dados"
    >
      <p>
        Esta página explica quais dados o Padrinho trata e com qual finalidade. A busca de ONGs não
        exige cadastro, e não vendemos dados pessoais.
      </p>
      <h2>Localização</h2>
      <p>
        O navegador pede sua permissão na primeira visita e ao buscar “Perto de mim”. A distância é
        calculada no seu aparelho, e não armazenamos sua localização: ela some ao fechar ou
        recarregar a página e não aparece no endereço dela.
      </p>
      <p>
        Para exibir seu endereço aproximado na busca, o navegador envia a localização arredondada ao
        serviço BigDataCloud, que também recebe seu endereço IP. Se a permissão já foi concedida,
        isso ocorre ao abrir a página. Você pode retirar a permissão nas configurações do navegador
        e buscar pela cidade.
      </p>
      <h2>Cookies e dados no seu aparelho</h2>
      <p>
        O navegador registra apenas que a permissão de localização já foi solicitada, para não
        repetir o pedido, e a sua escolha de não ser contado nas estatísticas, se você a fizer. O
        único cookie próprio do Padrinho mantém a ONG conectada à conta dela.
      </p>
      <h2>Hospedagem e estatísticas de visitas</h2>
      <p>
        O site é hospedado na Cloudflare, que recebe dados técnicos de cada acesso, como o endereço
        IP e a página visitada, para entregar e proteger o site. Esses dados podem ser tratados fora
        do Brasil.
      </p>
      <p>
        Para barrar robôs que ignoram as regras do site, guardamos por 24 horas o endereço IP de
        quem abre páginas proibidas a eles. Depois desse prazo, o registro é apagado
        automaticamente.
      </p>
      <p>
        Para medir as visitas, usamos o Cloudflare Web Analytics, que não utiliza cookies. Ele
        recebe dados como a página visitada, o site de origem, o país, o navegador e o tipo de
        aparelho. Temos acesso apenas aos totais.
      </p>
      {clarityId && (
        <>
          <p>
            Para entender como o site é usado e melhorá-lo, usamos o Microsoft Clarity, que registra
            as páginas visitadas, os toques, os cliques e a rolagem e permite rever a visita. Ele é
            usado sem cookies. O que você digita nos campos, as distâncias e o nome do lugar onde
            você está ficam ocultos na gravação, mas o endereço da página, que inclui o texto
            buscado, é registrado. As gravações não identificam você pelo nome e, em geral, ficam
            guardadas por 30 dias; algumas, por até 9 meses.
          </p>
          <p>
            A Microsoft recebe esses dados, inclusive o endereço IP, e também pode usá-los para os
            próprios fins, como publicidade, conforme a{" "}
            <a href="https://www.microsoft.com/pt-br/privacy/privacystatement" rel="noopener">
              Política de Privacidade da Microsoft
            </a>
            .
          </p>
        </>
      )}
      <p>
        Se preferir ficar fora das estatísticas{clarityId && " e das gravações"},{" "}
        <a href="/?contar=nao" rel="nofollow">
          desative-as neste navegador
        </a>
        : essa escolha fica registrada só no seu aparelho.
      </p>
      <h2>Conteúdo e links de outros sites</h2>
      <p>
        Alguns logos e fotos são carregados do site da ONG ou do serviço em que ela os hospeda, que
        também recebe seu endereço IP. Mapas, redes sociais e WhatsApp seguem as políticas de
        privacidade de cada serviço.
      </p>
      <h2>Apoio por Pix</h2>
      <p>
        O pagamento é feito no aplicativo do seu banco. Temos acesso aos dados que constam no
        extrato, como nome, valor e mensagem, e não os publicamos.
      </p>
      <h2>Contato por e-mail</h2>
      <p>
        Os dados que você envia por e-mail, como nome e contatos, são usados somente para responder
        e atender à sua solicitação. As mensagens passam pela Cloudflare e são recebidas no Gmail.
        Você pode pedir a exclusão delas.
      </p>
      <h2>Contas de ONGs</h2>
      <p>
        Armazenamos o e-mail e os dados informados no cadastro enquanto a conta existir. Não temos
        acesso à senha, apenas a um código calculado a partir dela.
      </p>
      <h2>Informações das ONGs</h2>
      <p>
        Os dados publicados vêm da própria ONG ou de fontes públicas, como o site dela, e têm a
        finalidade de permitir que as pessoas a encontrem e a ajudem.
      </p>
      <h2>Publicidade</h2>
      <p>
        O Padrinho não exibe anúncios no momento. Antes de qualquer mudança, esta página informará
        quais dados serão usados e como recusar.
      </p>
      <h2>Seus direitos</h2>
      <p>
        De acordo com a Lei Geral de Proteção de Dados (LGPD), você pode solicitar o acesso, a
        correção ou a exclusão dos seus dados, saber com quem foram compartilhados e se opor ao uso
        deles. Também pode apresentar uma reclamação à Autoridade Nacional de Proteção de Dados
        (ANPD).
      </p>
    </TextPage>
  );
}
