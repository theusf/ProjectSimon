import type { ComponentType } from "react";
import { AdoptCat } from "./AdoptCat";
import { AdoptDog } from "./AdoptDog";
import { Donate } from "./Donate";

export type Post = {
  slug: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  updated: string; // AAAA-MM-DD: mude ao conferir os dados de novo
  Body: ComponentType;
};

// Do mais novo para o mais antigo. Artigo novo: um arquivo nesta pasta e um item aqui.
// Fotos livres do Unsplash: 1587300003388-59208cc962cb, 1514888286974-6c03e2ca1dba e 1568640347023-a616a30bc3bd.
export const posts: Post[] = [
  {
    slug: "adotar-cachorro-em-campinas",
    title: "Como adotar um cachorro em Campinas",
    description:
      "Feiras de adoção em Campinas, documentos, taxas e o que ter em casa antes de levar um cachorro.",
    image: { src: "/blog/cachorro.webp", alt: "Um cachorro branco e marrom sorri na praia" },
    updated: "2026-12-30",
    Body: AdoptDog,
  },
  {
    slug: "adotar-gato-em-campinas",
    title: "Adotar um gato em Campinas: onde e quanto custa",
    description:
      "ONGs com gatos para adoção em Campinas e quanto custam a chegada e cada mês com um gato.",
    image: { src: "/blog/gato.webp", alt: "Um gato branco e preto deitado olha para a câmera" },
    updated: "2026-12-30",
    Body: AdoptCat,
  },
  {
    slug: "o-que-doar-para-ong-de-animais",
    title: "O que doar para uma ONG de animais em Campinas",
    description:
      "O que as ONGs de animais de Campinas pedem, onde entregar e como ajudar sem gastar.",
    image: { src: "/blog/doar.webp", alt: "Biscoitos em forma de osso em um fundo rosa" },
    updated: "2026-12-30",
    Body: Donate,
  },
];

export const longDate = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
