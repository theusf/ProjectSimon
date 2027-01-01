import { PostLink } from "@/components/PostLink";

const gazette = "https://portal-adm.campinas.sp.gov.br/sites/default/files/publicacoes-dom/dom";

export function AnimalAmbulance() {
  return (
    <>
      <p>
        Achou um cachorro ou gato sem tutor ferido na rua, em Campinas? Ligue para o{" "}
        <strong>156</strong>, de segunda a sexta, das 8h às 17h. À noite, nos fins de semana e nos
        feriados, ligue para <strong>(19) 99398-4517</strong>. O serviço é gratuito.
      </p>
      <h2>O que é o Samu Animal de Campinas?</h2>
      <p>
        É uma ambulância da Prefeitura de Campinas com equipe para dar os primeiros socorros e
        recolher cães e gatos de rua em emergência. Funciona desde 2017 e faz parte do Departamento
        de Proteção e Bem-Estar Animal (DPBEA). Em 2025, resgatou 836 animais.
      </p>
      <h2>Como funciona o Samu Animal em Campinas?</h2>
      <p>Ele atende quando as três coisas são verdade:</p>
      <ul>
        <li>é um cão ou gato sem tutor;</li>
        <li>ele está em local público, como rua ou praça;</li>
        <li>o caso é grave: atropelamento, ferimento sério ou risco de morte.</li>
      </ul>
      <p>Se o animal tem tutor, quem deve levar ao veterinário é o tutor.</p>
      <h2>O que dizer ao chamar o Samu Animal?</h2>
      <p>
        Diga se é cão ou gato, o que aconteceu e o endereço exato, com um ponto de referência. A
        equipe faz perguntas para decidir a prioridade, e o tempo de chegada pode variar.
      </p>
      <h2>Para onde vai o animal resgatado?</h2>
      <p>
        Desde março de 2026, os casos encaminhados pelo DPBEA são tratados no Hospital Veterinário
        da PUC-Campinas. Ele não é aberto ao público. Depois, os animais podem ser vistos para
        adoção no <PostLink href="https://portalanimal.campinas.sp.gov.br">Portal Animal</PostLink>.
      </p>
      <h2>E se for maus-tratos?</h2>
      <p>
        Denuncie pelo 156. Se estiver acontecendo agora, ligue para a Polícia Militar, no 190. Anote
        o endereço e, se for seguro, faça fotos ou vídeos. No Brasil, maltratar cão ou gato é crime,
        com pena de 2 a 5 anos de prisão.
      </p>
      <h2>Quais leis protegem os animais em Campinas?</h2>
      <ul>
        <li>
          <b>Estatuto dos animais (Lei 15.449, de 2017):</b> é a base de todas as outras.
        </li>
        <li>
          <b>Correntes (Lei 16.489, de 2023):</b> proíbe manter o animal preso de um jeito que
          prejudique a saúde dele. Autoria: Débora Palermo.
        </li>
        <li>
          <b>Animais comunitários (Lei 16.829, de 2025):</b> trata dos animais de rua cuidados pela
          vizinhança. Autoria: Gustavo Petta, com texto final também de Arnaldo Salvetti e Luiz
          Rossini.
        </li>
        <li>
          <b>Multas (Lei 16.883, de março de 2026):</b> cerca de R$ 3,8 mil a R$ 9,7 mil por animal
          maltratado. O valor dobra se o culpado for o tutor. Autoria: Hebert Ganem.
        </li>
        <li>
          <b>Animais como brinde (Lei 16.963, de setembro de 2026):</b> proíbe dar animais em rifas,
          sorteios e promoções. Autoria: Hebert Ganem.
        </li>
        <li>
          <b>Focinheira (Lei 16.967, de setembro de 2026):</b> exige focinheira na rua para cães de
          raças consideradas perigosas e para cães grandes. Autoria: Otto Alejandro.
        </li>
      </ul>
      <h2>Outras cidades têm um serviço assim?</h2>
      <p>
        Sim. Curitiba começou em 2019, e Belo Horizonte tem o SamuVet. Em 2019, a imprensa já
        contava que 56 prefeituras tinham procurado Campinas para conhecer o serviço.
      </p>
      <p>
        Quer ajudar os animais que já foram resgatados? Veja as{" "}
        <PostLink href="/campinas">ONGs de Campinas</PostLink>, como o{" "}
        <PostLink href="/ongs/gavaa">GAVAA</PostLink>, que cuida de animais do abrigo municipal.
      </p>
      <p className="text-muted text-sm">
        O Padrinho não tem ligação com a Prefeitura nem com vereadores ou partidos. Fontes:{" "}
        <PostLink href="https://portal-adm.campinas.sp.gov.br/servico/atendimento-emergencial-de-caes-e-gatos-samu-animal">
          Prefeitura
        </PostLink>
        , Diário Oficial (<PostLink href={`${gazette}/603565365712536576035605.pdf`}>2023</PostLink>
        , <PostLink href={`${gazette}/1740811329741113297417408125.pdf`}>2025</PostLink>,{" "}
        <PostLink href={`${gazette}/1856361386340313863418563624.pdf`}>março</PostLink> e{" "}
        <PostLink href={`${gazette}/2032311488040914880420323116.pdf`}>setembro de 2026</PostLink>
        ),{" "}
        <PostLink href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14064.htm">
          Lei federal 14.064
        </PostLink>
        ,{" "}
        <PostLink href="https://www.correiodamanha.com.br/nacional/sao-paulo/campinas/2026/03/268506-hospital-veterinario-da-puc-campinas-comeca-a-atender-animais-resgatados-pelo-samu-animal.html">
          Correio da Manhã
        </PostLink>
        ,{" "}
        <PostLink href="https://www.acidadeon.com/campinas/cotidiano/campinas-bate-recorde-de-denuncias-de-maus-tratos-a-animais-veja-como-denunciar/">
          ACidade ON
        </PostLink>
        ,{" "}
        <PostLink href="https://maisexpressao.com.br/noticia/samu-animal-de-campinas-e-destaque-em-nova-serie-do-fantastico-53462.html">
          Mais Expressão
        </PostLink>
        ,{" "}
        <PostLink href="https://www.petlove.com.br/dicas/samu-veterinario-de-curitiba-atende-quase-100-pets-em-um-mes-de-funcionamento">
          Petlove
        </PostLink>{" "}
        e{" "}
        <PostLink href="https://prefeitura.pbh.gov.br/noticias/samuvet-ultrapassa-mil-atendimentos-e-reforca-o-compromisso-de-bh-com-o-bem-estar-animal">
          Prefeitura de Belo Horizonte
        </PostLink>
        .
      </p>
    </>
  );
}
