import { PostLink } from "@/components/PostLink";
import { ShopBox } from "@/components/ShopBox";

export function AdoptCat() {
  return (
    <>
      <p>
        Conte com R$ 250 a R$ 720 para receber o gato e R$ 135 a R$ 200 por mês de ração e areia.
        Veterinário e imprevistos ficam por fora.
      </p>
      <h2>Quais ONGs têm gatos para adoção em Campinas?</h2>
      <ul>
        <li>
          <PostLink href="/ongs/gatos-da-lagoa-taquaral">Gatos da Lagoa Taquaral</PostLink>: gatos
          do Parque Portugal, já castrados. Tem formulário, entrevista e visita.
        </li>
        <li>
          <PostLink href="/ongs/gaar-campinas">GAAR</PostLink>: os gatos não vão à feira. Escolha no
          site e preencha o formulário.
        </li>
        <li>
          <PostLink href="/ongs/gavaa">GAVAA</PostLink>: mostra os gatos no site.
        </li>
        <li>
          <PostLink href="/ongs/alianca-do-bem">Aliança do Bem</PostLink>: entrega os animais
          castrados, vacinados e vermifugados.
        </li>
      </ul>
      <h2>Quanto custa receber o gato?</h2>
      <ul>
        <li>Caixa de areia e pá: R$ 60 a R$ 150</li>
        <li>Caixa de transporte: R$ 80 a R$ 200</li>
        <li>Arranhador: R$ 70 a R$ 250</li>
        <li>Potes de água e comida: R$ 40 a R$ 120</li>
      </ul>
      <p>
        Se você mora em apartamento, some as telas nas janelas. O preço depende do tamanho, então
        peça um orçamento.
      </p>
      <ShopBox />
      <h2>Quanto custa um gato por mês?</h2>
      <ul>
        <li>Ração premium: R$ 90 a R$ 130</li>
        <li>Areia: R$ 45 a R$ 70</li>
      </ul>
      <h2>E o veterinário?</h2>
      <p>
        Uma consulta custa de R$ 100 a R$ 300, e a vacina V4, de R$ 80 a R$ 160 por dose. Adotar um
        gato já castrado evita mais um gasto: a cirurgia particular vai de R$ 150 a R$ 700.
      </p>
      <p>
        Guarde um pouco todo mês. Uma emergência pode passar de R$ 1.500, e é ela que costuma pesar.
      </p>
      <p>
        Veja todas as <PostLink href="/campinas">ONGs de animais em Campinas</PostLink> ou{" "}
        <PostLink href="/regiao-metropolitana-de-campinas">na região</PostLink>.
      </p>
      <p className="text-muted text-sm">
        Os preços são estimativas de 2026, e não só de Campinas. Fontes:{" "}
        <PostLink href="https://duubpets.com.br/blog/post/quanto-custa-ter-um-gato-guia-2026">
          Duubpets
        </PostLink>{" "}
        (itens, em Barueri),{" "}
        <PostLink href="https://www.itatiaia.com.br/pets-e-animais/planejamento-financeiro-quanto-custa-manter-um-gato-adulto/">
          Itatiaia
        </PostLink>{" "}
        (ração),{" "}
        <PostLink href="https://www.petssaudaveis.com.br/blog/gatos/quanto-custa-ter-um-gato-por-mes-conta-real-2026">
          Pets Saudáveis
        </PostLink>{" "}
        (areia e emergência) e{" "}
        <PostLink href="https://acharvet.com.br/guias/quanto-custa-veterinario">Achar Vet</PostLink>{" "}
        (veterinário).
      </p>
    </>
  );
}
