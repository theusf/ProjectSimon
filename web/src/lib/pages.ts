import { contactEmail } from "./site";

// "Para ONGs" só existe com SHOW_FOR_ONGS=1, por enquanto na homologação.
export const showForOngs = process.env.SHOW_FOR_ONGS === "1";

// Páginas institucionais: aparecem no sitemap e no rodapé, na coluna de cada grupo.
export const pages = [
  { path: "/sobre", title: "Sobre nós", group: "Padrinho" },
  { path: "/blog", title: "Blog", group: "Padrinho" },
  { path: "/seguranca", title: "Segurança", group: "Padrinho" },
  ...(showForOngs ? [{ path: "/para-ongs", title: "Para ONGs", group: "Padrinho" }] : []),
  { path: "/apoie", title: "Apoie o projeto", group: "Padrinho" },
  // Sem CONTACT_EMAIL não há para onde escrever, e a página não existe.
  ...(contactEmail ? [{ path: "/contato", title: "Contato", group: "Padrinho" }] : []),
  { path: "/termos", title: "Termos de uso", group: "Informações" },
  { path: "/privacidade", title: "Privacidade", group: "Informações" },
];
