import { PostLink } from "@/components/PostLink";

const site = "https://gatosdalagoa.com.br/pages";

export function LagoonCats() {
  return (
    <>
      <p>
        Cerca de 250 gatos vivem na Lagoa do Taquaral, em Campinas. Quem garante comida, castração e
        remédio para eles são os voluntários da ONG{" "}
        <PostLink href="/ongs/gatos-da-lagoa-taquaral">Gatos da Lagoa Taquaral</PostLink>. Ela
        precisa de ajuda para continuar.
      </p>
      <h2>Por que há tantos gatos na Lagoa?</h2>
      <p>
        Há gatos no parque há mais de 30 anos, e parte deles foi abandonada pelos antigos donos. A
        ONG já chegou a cuidar de mais de 550 ao mesmo tempo. Muitos foram adotados.
      </p>
      <h2>Qual é a ONG de animais do Taquaral?</h2>
      <p>É a Gatos da Lagoa Taquaral, que cuida dos gatos do parque. O que ela faz:</p>
      <ul>
        <li>Mantém 18 pontos de comida e água no Parque Portugal.</li>
        <li>Castra os gatos. Os ariscos voltam para o parque, onde já sabem viver.</li>
        <li>
          Cuida dos mansos, filhotes, idosos e doentes na Casinha, até a recuperação ou a adoção.
        </li>
      </ul>
      <p>São mais de 40 voluntários, e tudo é pago com doações, tampinhas e venda de artesanato.</p>
      <h2>Quais são as formas de ajudar?</h2>
      <ul>
        <li>
          <b>Pix:</b> a chave é o CNPJ da ONG, 21.657.568/0001-50. O dinheiro vai direto para ela.
        </li>
        <li>
          <b>Todo mês:</b> pelo{" "}
          <PostLink href="https://apoia.se/gatosdalagoataquaral">Apoia.se da ONG</PostLink>.
        </li>
        <li>
          <b>Tampinhas e lacres:</b> deixe tampinhas plásticas e lacres de latinha no Portão 3 do
          parque. A ONG vende para reciclagem.
        </li>
        <li>
          <b>Tempo:</b> para <PostLink href={`${site}/Voluntariado.php`}>ser voluntário</PostLink>,
          escreva para gatosdalagoacampinas@gmail.com.
        </li>
        <li>
          <b>Adoção:</b> preencha o formulário no{" "}
          <PostLink href="https://gatosdalagoa.com.br">site da ONG</PostLink>. Os gatos já vão
          castrados.
        </li>
      </ul>
      <h2>O que fazer quando for ao parque?</h2>
      <ul>
        <li>
          Leve o cachorro sempre na guia. Em 2019, protetores contaram que cães mataram dois gatos e
          dois saruês no parque em seis dias.
        </li>
        <li>Não mexa nos potes de comida e água.</li>
        <li>
          Viu um gato machucado? Avise a ONG pelo{" "}
          <PostLink href="https://instagram.com/gatosdalagoa">Instagram</PostLink>. Se for grave,{" "}
          <PostLink href="/blog/samu-animal-campinas">chame o Samu Animal</PostLink>.
        </li>
      </ul>
      <h2>Não pode mais ficar com o seu gato?</h2>
      <p>
        Não deixe na Lagoa. Ele não sabe viver ali, e cada abandono pesa sobre quem já cuida de
        centenas. Peça ajuda para achar um novo lar a uma das{" "}
        <PostLink href="/campinas">ONGs de Campinas</PostLink>.
      </p>
      <p className="text-muted text-sm">
        Foto ilustrativa. O Padrinho não recebe nada dessas doações. Fontes:{" "}
        <PostLink href={`${site}/Doacoes.php`}>site da ONG</PostLink>,{" "}
        <PostLink href="https://www.acidadeon.com/campinas/cotidiano/250-gatos-vivem-na-lagoa-do-taquaral-conheca-quem-cuida-deles/">
          ACidade ON
        </PostLink>{" "}
        (setembro de 2026) e{" "}
        <PostLink href="https://olharanimal.org/gatos-estao-sendo-mortos-por-caes-sem-guia-na-lagoa-do-taquaral-em-campinas-sp/">
          Olhar Animal
        </PostLink>{" "}
        (junho de 2019).
      </p>
    </>
  );
}
