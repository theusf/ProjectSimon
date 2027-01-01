import { PostLink } from "@/components/PostLink";

// Sem links de loja: aqui a compra deve ir pelos canais que ajudam as próprias ONGs.
export function Donate() {
  return (
    <>
      <p>
        Ração é o pedido que mais se repete. Mas cada ONG precisa de coisas diferentes, então vale
        olhar a lista antes de comprar.
      </p>
      <h2>O que cada ONG pede?</h2>
      <ul>
        <li>
          <PostLink href="/ongs/gaar-campinas">GAAR</PostLink>: ração, sachês, areia para gatos,
          tapetes higiênicos, itens de higiene e medicamentos.
        </li>
        <li>
          <PostLink href="/ongs/gavaa">GAVAA</PostLink>: ração premium para adultos e filhotes,
          cobertas, roupinhas, coleiras, shampoo, antipulgas e vermífugos.
        </li>
        <li>
          <PostLink href="/ongs/aaac">AAAC</PostLink>: brinquedos, caminhas, cobertores e casinhas.
          Para ração e medicamentos, fale com ela antes.
        </li>
        <li>
          <PostLink href="/ongs/alianca-do-bem">Aliança do Bem</PostLink>: ração, cobertores e
          produtos de limpeza.
        </li>
      </ul>
      <h2>Onde entregar doações para ONGs de animais?</h2>
      <ul>
        <li>
          GAAR: na Petcamp de Barão Geraldo (Av. Albino José Barbosa de Oliveira, 948). A loja
          também tem uma lista solidária no site.
        </li>
        <li>GAVAA: aos sábados, das 11h às 16h30, na feira da Cobasi do Galleria Shopping.</li>
        <li>As outras: combine com a ONG pelos contatos da página dela.</li>
      </ul>
      <h2>Posso doar remédio?</h2>
      <p>
        Pode, se a ONG pedir. Pergunte antes e leve só o que estiver na validade e na embalagem
        original.
      </p>
      <h2>Dá para ajudar sem gastar?</h2>
      <ul>
        <li>
          Junte tampinhas plásticas e lacres de latinha para a{" "}
          <PostLink href="/blog/gatos-da-lagoa-do-taquaral">Gatos da Lagoa Taquaral</PostLink>. A
          coleta fica no Portão 3 do parque.
        </li>
        <li>Ofereça lar temporário ou ajude em uma feira de adoção.</li>
        <li>
          Compartilhe os animais que esperam um lar, ou{" "}
          <PostLink href="/blog/adotar-cachorro-em-campinas">adote um cachorro</PostLink>.
        </li>
      </ul>
      <p>
        Veja como ajudar cada <PostLink href="/campinas">ONG de Campinas</PostLink> ou{" "}
        <PostLink href="/regiao-metropolitana-de-campinas">da região</PostLink>.
      </p>
      <p className="text-muted text-sm">
        Fontes: <PostLink href="https://gaarcampinas.org/quero-doar">GAAR</PostLink>,{" "}
        <PostLink href="https://www.gavaa.com.br/quero-doar-racoes-remedios-e-produtos">
          GAVAA
        </PostLink>
        , <PostLink href="https://aaac.org.br/">AAAC</PostLink>,{" "}
        <PostLink href="https://www.aliancadobem.org.br">Aliança do Bem</PostLink> e{" "}
        <PostLink href="https://gatosdalagoa.com.br/pages/Doacoes.php">
          Gatos da Lagoa Taquaral
        </PostLink>
        .
      </p>
    </>
  );
}
