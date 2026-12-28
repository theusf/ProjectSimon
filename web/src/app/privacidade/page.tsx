import type { Metadata } from "next";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  alternates: { canonical: "/privacidade" },
};

export default function Privacy() {
  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-4 [&_h2]:font-semibold [&_h2]:text-lg">
      <h1 className="font-semibold text-2xl">Privacidade</h1>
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
        permissão, isso acontece ao abrir a página.
      </p>
      <h2>Contas de ONGs</h2>
      <p>
        Guardamos o e-mail e os dados que a ONG informa no cadastro. A senha não chega até nós: só
        um código calculado a partir dela. Usamos um cookie apenas para manter a ONG conectada.
      </p>
      <h2>Outros sites</h2>
      <p>
        Logos e fotos são carregados do site de cada ONG, que recebe o endereço IP de quem abre a
        página. Links para mapa, redes sociais e WhatsApp seguem as regras desses serviços.
      </p>
      <h2>Informações das ONGs</h2>
      <p>
        Os dados vêm da própria ONG ou de fontes públicas, como o site dela.
        {contactEmail && (
          <>
            {" "}
            Para corrigir ou remover um perfil, ou falar sobre seus dados, escreva para{" "}
            <a href={`mailto:${contactEmail}`} className="link text-accent-strong">
              {contactEmail}
            </a>
            .
          </>
        )}
      </p>
    </article>
  );
}
