// Lojas que pagam comissão ao Padrinho. Com a lista vazia, a caixa de compras não aparece.
// Ao pôr a primeira: atualizar Sobre, Termos e Privacidade antes de publicar.
type Partner = { name: string; url: string };

const partners: Partner[] = [];

// A homologação mostra uma loja de exemplo, que não rende nada.
const testing = process.env.NEXT_PUBLIC_TEST_ADS === "1";
const example: Partner[] = [{ name: "Petz (exemplo)", url: "https://www.petz.com.br/" }];

export const activePartners = partners.length === 0 && testing ? example : partners;
