import { PostLink } from "@/components/PostLink";
import { ShopBox } from "@/components/ShopBox";

export function AdoptDog() {
  return (
    <>
      <p>
        O caminho mais fácil é ir a uma feira de adoção. Em Campinas há feira quase todo sábado, e
        você conhece os cachorros antes de decidir.
      </p>
      <h2>Onde há feira de adoção em Campinas?</h2>
      <ul>
        <li>
          <PostLink href="/ongs/gaar-campinas">GAAR</PostLink>: sábados, das 9h30 às 12h, na Petcamp
          de Barão Geraldo (Av. Albino José Barbosa de Oliveira, 948). Só cachorros.
        </li>
        <li>
          <PostLink href="/ongs/gavaa">GAVAA</PostLink>: sábados, das 11h às 16h30, na Cobasi do
          Galleria Shopping. São animais que estavam no abrigo municipal.
        </li>
        <li>
          <PostLink href="/ongs/aaac">AAAC</PostLink>: segundo sábado do mês, das 10h às 13h, na
          Cobasi do Cambuí (Av. Orosimbo Maia).
        </li>
        <li>
          Prefeitura (DPBEA): faz feiras em datas avulsas. O abrigo fica na Rua das Sapucaias, na
          Vila Boa Vista, e os animais aparecem no{" "}
          <PostLink href="https://portalanimal.campinas.sp.gov.br">Portal Animal</PostLink>.
        </li>
      </ul>
      <p>Datas mudam em feriados e dias de chuva. Confirme no Instagram da ONG antes de sair.</p>
      <h2>O que levar para adotar um cachorro?</h2>
      <p>
        Documento com foto, CPF, comprovante de residência e uma coleira com guia. Quase sempre há
        um formulário, uma conversa e um termo para assinar.
      </p>
      <h2>Quanto custa adotar um cachorro?</h2>
      <p>
        O GAAR pede R$ 100 e aceita adotantes a partir de 18 anos. A AAAC pede R$ 50 e idade acima
        de 21. O valor ajuda a cuidar dos próximos animais. Nas outras, pergunte antes. Prefere um
        gato? Veja{" "}
        <PostLink href="/blog/adotar-gato-em-campinas">onde adotar e quanto custa</PostLink>.
      </p>
      <h2>O que ter em casa no primeiro dia?</h2>
      <ul>
        <li>Coleira com plaquinha: nome do cachorro e seu telefone.</li>
        <li>A mesma ração que ele já come. Se quiser trocar, misture aos poucos.</li>
        <li>Potes de água e comida, e uma caminha em um canto calmo.</li>
        <li>Portões e janelas fechados. Nas primeiras semanas, ele pode tentar fugir.</li>
      </ul>
      <ShopBox />
      <h2>E se ele ficar quieto ou com medo?</h2>
      <p>
        É comum no começo. Dê espaço, não force carinho e deixe que ele se aproxime. Se ele parar de
        comer, vomitar ou tiver diarreia, fale com um veterinário.
      </p>
      <p>
        Veja todas as <PostLink href="/campinas">ONGs de animais em Campinas</PostLink> ou{" "}
        <PostLink href="/regiao-metropolitana-de-campinas">na região</PostLink>.
      </p>
      <p className="text-muted text-sm">
        Fontes: <PostLink href="https://gaarcampinas.org/feiras-de-adocao">GAAR</PostLink>,{" "}
        <PostLink href="https://www.gavaa.com.br/manual-do-adotante-para-caes-adultos/">
          GAVAA
        </PostLink>
        , <PostLink href="https://aaac.org.br/adote/">AAAC</PostLink> e{" "}
        <PostLink href="https://www.correiodamanha.com.br/nacional/sao-paulo/campinas/2026/11/337436-campinas-realiza-feira-de-adocao-com-caes-e-gatos-no-dpbea.html">
          Correio da Manhã
        </PostLink>
        .
      </p>
    </>
  );
}
