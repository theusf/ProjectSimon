// Formas de ajudar uma ONG, na ordem em que aparecem no perfil.
export const helpLabels = {
  adopt: "Adotar",
  foster: "Dar lar temporário",
  volunteer: "Ser voluntário",
  donate: "Doar",
  supplies: "Doar ração e itens",
  monthly: "Apoio mensal",
  member: "Virar associado",
  shop: "Comprar da ONG",
  events: "Ir a eventos e campanhas",
  spread: "Divulgar",
};

export type HelpWay = keyof typeof helpLabels;
export const helpWays = Object.keys(helpLabels) as HelpWay[];
