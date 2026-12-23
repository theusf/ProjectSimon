// "Barão Geraldo" e "barao geraldo" viram o mesmo texto.
export const plain = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

export const slugify = (text: string) =>
  plain(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const formatKm = (km: number) => `${km.toFixed(1).replace(".", ",")} km`;
