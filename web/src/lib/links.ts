// Aceita "ong.org" ou "https://ong.org". Devolve null se não for um link web.
export function parseWebsite(input: string) {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`);
    const web = url.protocol === "https:" || url.protocol === "http:";
    return web && url.hostname.includes(".") ? url.href : null;
  } catch {
    return null;
  }
}

// Imagem hospedada no site da ONG. Só https, para não quebrar em página segura.
export function parseImage(input: string) {
  const url = parseWebsite(input);
  return url?.startsWith("https://") ? url : null;
}

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
export const whatsappUrl = (number: string) => `https://wa.me/55${number}`;

type Contacts = Record<"website" | "instagram" | "whatsapp", string | null>;

// Onde falar com a ONG: o site dela (ou o Facebook, salvo como site) e, sem ele, as redes.
export function contactUrl({ website, instagram, whatsapp }: Contacts) {
  if (website) return website;
  if (instagram) return instagramUrl(instagram);
  return whatsapp ? whatsappUrl(whatsapp) : null;
}

// Aceita "@perfil", "perfil" ou o link do Instagram. Devolve só o nome do perfil, ou null.
export function parseInstagram(input: string) {
  const handle = input
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?].*$/, "");
  return /^[\w.]{1,30}$/.test(handle) ? handle : null;
}
