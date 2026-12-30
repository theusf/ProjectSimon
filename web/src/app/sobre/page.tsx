import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { listCities, listOngs } from "@/lib/ongs";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "O Padrinho é um site gratuito para encontrar ONGs de proteção animal em Campinas e região. Conheça o propósito e a história do projeto.",
  alternates: { canonical: "/sobre" },
};

export default async function About() {
  const total = (await listOngs()).length;
  const cities = (await listCities()).map((city) => city.name);
  const names = new Intl.ListFormat("pt-BR").format(cities);
  return (
    <TextPage
      title="Sobre nós"
      contact="Para indicar uma ONG, enviar uma sugestão ou tirar dúvidas"
    >
      <p>
        O Padrinho é um site gratuito que reúne ONGs de proteção animal e ajuda você a encontrar as
        mais próximas.
      </p>
      <h2>Nosso propósito</h2>
      <p>
        Animais resgatados precisam de alimentação, vacinas, castração e tratamento veterinário.
        Muitas pessoas querem contribuir, mas não sabem quais ONGs atuam na sua cidade. O Padrinho
        existe para aproximar essas pessoas das ONGs.
      </p>
      <h2>Como funciona</h2>
      <p>
        A busca é feita por localização, cidade ou nome, sem necessidade de cadastro. Cada ONG tem
        uma página com endereço, contatos e formas de ajudar. A partir daí, o contato é feito
        diretamente com ela.
      </p>
      <h2>Onde estamos</h2>
      <p>
        Hoje são {total} ONGs em {cities.length} cidades: {names}.
      </p>
      <h2>Nossa história</h2>
      <p>
        O Padrinho nasceu como trabalho de conclusão do curso de Desenvolvimento de Sistemas do
        Colégio Técnico de Campinas. Hoje é um projeto independente, dedicado a Campinas e região.
      </p>
      <p>
        <Link href="/" className="link link--accent">
          Buscar ONGs
        </Link>
      </p>
    </TextPage>
  );
}
