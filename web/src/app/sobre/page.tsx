import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { listCities, listOngs } from "@/lib/ongs";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "O Padrinho é um site gratuito para encontrar ONGs de proteção animal em Campinas e região. Veja como funciona e como ajudar.",
  alternates: { canonical: "/sobre" },
};

export default async function About() {
  const total = (await listOngs()).length;
  const cities = (await listCities()).map((city) => city.name);
  const names = new Intl.ListFormat("pt-BR").format(cities);
  return (
    <TextPage title="Sobre nós">
      <p>
        O Padrinho é um site gratuito para encontrar ONGs de proteção animal perto de você. Não
        precisa de conta.
      </p>
      <h2>Por que o Padrinho existe?</h2>
      <p>
        Animais resgatados precisam de ração, vacinas, castração e tratamento. Muita gente quer
        ajudar, mas nem todos podem levar um animal para casa ou sabem quem cuida deles na sua
        cidade. O Padrinho aproxima essas pessoas das ONGs.
      </p>
      <h2>Como funciona?</h2>
      <p>
        Você busca pela sua localização, pela cidade ou pelo nome. Cada ONG tem uma página com o que
        sabemos sobre ela, como endereço, contatos e formas de ajudar. Depois, a conversa é direto
        com a ONG.
      </p>
      <h2>Quais cidades têm ONGs no Padrinho?</h2>
      <p>
        Hoje são {total} ONGs em {cities.length} cidades: {names}.
      </p>
      <h2>Como ajudar uma ONG sem adotar?</h2>
      <p>
        Você pode doar dinheiro, ração ou itens, dar lar temporário, ser voluntário, comprar da ONG
        ou divulgar o trabalho dela. A página de cada ONG mostra o que ela aceita.
      </p>
      <h2>Como começou?</h2>
      <p>
        A ideia nasceu como trabalho de conclusão do curso de Desenvolvimento de Sistemas do Colégio
        Técnico de Campinas. Hoje é um projeto independente, que começa por Campinas e região.
      </p>
      <p>
        <Link href="/" className="link link--accent">
          Buscar ONGs
        </Link>
      </p>
    </TextPage>
  );
}
