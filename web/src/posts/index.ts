import type { ComponentType } from "react";
import { AdoptCat } from "./AdoptCat";
import { AdoptDog } from "./AdoptDog";
import { AnimalAmbulance } from "./AnimalAmbulance";
import { Donate } from "./Donate";
import { LagoonCats } from "./LagoonCats";

// Poucas e largas. Só aparece no site a que tem artigo.
export const categories = {
  adocao: {
    title: "Adoção",
    description: "Onde adotar cães e gatos em Campinas e região, e como preparar a casa.",
  },
  "como-ajudar": {
    title: "Como ajudar",
    description: "Formas de ajudar as ONGs de animais de Campinas e região, com ou sem dinheiro.",
  },
  emergencia: {
    title: "Emergência e leis",
    description: "Quem chamar em uma emergência com animais em Campinas e o que diz a lei.",
  },
};

export type Category = keyof typeof categories;

export type Post = {
  slug: string;
  category: Category;
  title: string; // comece pelo que se busca no Google, com a cidade; até 50 caracteres. O slug não muda depois de publicado
  description: string;
  image: { src: string; alt: string };
  minutes: number; // tempo de leitura: cerca de 200 palavras por minuto
  published: string; // AAAA-MM-DD
  updated: string; // mude ao conferir os dados de novo
  Body: ComponentType;
};

// Do mais novo para o mais antigo: o primeiro é o destaque do blog. Artigo novo: um arquivo nesta pasta e um item aqui.
// Fotos livres do Unsplash: 1574158622682-e40e69881006, 1561037404-61cd46aa615b, 1587300003388-59208cc962cb,
// 1514888286974-6c03e2ca1dba e 1592194996308-7b43878e84a6.
export const posts: Post[] = [
  {
    slug: "gatos-da-lagoa-do-taquaral",
    category: "como-ajudar",
    title: "Gatos da Lagoa do Taquaral: como ajudar e adotar",
    description:
      "Cerca de 250 gatos vivem na Lagoa do Taquaral, em Campinas. Veja como doar, adotar ou ser voluntário na ONG que cuida deles.",
    image: { src: "/blog/gatos-da-lagoa.webp", alt: "Um gato rajado de olhos verdes ao ar livre" },
    minutes: 2,
    published: "2026-12-31",
    updated: "2026-12-31",
    Body: LagoonCats,
  },
  {
    slug: "samu-animal-campinas",
    category: "emergencia",
    title: "Samu Animal Campinas: telefone e como chamar",
    description:
      "Telefones do Samu Animal, quando ele atende, como denunciar maus-tratos e as leis de Campinas.",
    image: { src: "/blog/samu-animal.webp", alt: "Um cachorro preto e branco olha para a câmera" },
    minutes: 3,
    published: "2026-12-31",
    updated: "2026-12-31",
    Body: AnimalAmbulance,
  },
  {
    slug: "adotar-cachorro-em-campinas",
    category: "adocao",
    title: "Adoção de cachorro em Campinas: onde e como adotar",
    description:
      "Feiras de adoção em Campinas, documentos, taxas e o que ter em casa antes de levar um cachorro.",
    image: { src: "/blog/cachorro.webp", alt: "Um cachorro branco e marrom de boca aberta" },
    minutes: 2,
    published: "2026-12-31",
    updated: "2026-12-31",
    Body: AdoptDog,
  },
  {
    slug: "adotar-gato-em-campinas",
    category: "adocao",
    title: "Adoção de gatos em Campinas: onde adotar e custos",
    description:
      "ONGs com gatos para adoção em Campinas e quanto custam a chegada e cada mês com um gato.",
    image: { src: "/blog/gato.webp", alt: "Um gato branco e preto deitado olha para a câmera" },
    minutes: 2,
    published: "2026-12-31",
    updated: "2026-12-31",
    Body: AdoptCat,
  },
  {
    slug: "o-que-doar-para-ong-de-animais",
    category: "como-ajudar",
    title: "Doação para ONG de animais em Campinas: o que doar",
    description:
      "O que as ONGs de animais de Campinas pedem, onde entregar e como ajudar sem gastar.",
    image: { src: "/blog/doar.webp", alt: "Um filhote de gato levanta a pata" },
    minutes: 2,
    published: "2026-12-31",
    updated: "2026-12-31",
    Body: Donate,
  },
];

export const activeCategories = (Object.keys(categories) as Category[]).filter((category) =>
  posts.some((post) => post.category === category),
);

export const postPath = (post: Post) => `/blog/${post.slug}`;
export const categoryPath = (category: Category) => `/blog/categoria/${category}`;

// "Mais no blog": primeiro os da mesma categoria, depois os outros.
export const relatedPosts = (post: Post) =>
  posts
    .filter((other) => other !== post)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

export const longDate = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
