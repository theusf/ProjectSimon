import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Sobre nós",
  description: "O Padrinho ajuda você a encontrar ONGs de proteção animal perto de casa.",
  alternates: { canonical: "/sobre" },
};

export default function About() {
  return (
    <TextPage title="Sobre nós">
      <p>
        O Padrinho ajuda você a encontrar ONGs de proteção animal perto de casa. É gratuito e não
        precisa de conta.
      </p>
      <h2>Por que existe</h2>
      <p>
        Animais resgatados precisam de ração, vacinas, castração e tratamento. Muita gente quer
        ajudar, mas nem todos podem levar um animal para casa ou sabem quem cuida deles na sua
        cidade. O Padrinho aproxima essas pessoas das ONGs.
      </p>
      <h2>Como funciona</h2>
      <p>
        Você busca pela sua localização, pela cidade ou pelo nome. Cada ONG tem uma página com o que
        sabemos sobre ela, como endereço, contatos e formas de ajudar. Depois, a conversa é direto
        com a ONG.
      </p>
      <h2>Como começou</h2>
      <p>
        A ideia nasceu como trabalho de conclusão do curso de Desenvolvimento de Sistemas do Colégio
        Técnico de Campinas. Hoje é um projeto independente, que começa por Campinas e região.
      </p>
      <p>
        <Link href="/" className="link font-semibold text-accent-strong">
          Buscar ONGs
        </Link>
      </p>
    </TextPage>
  );
}
