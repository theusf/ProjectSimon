// Endereço público, como https://exemplo.com.br. Sem ele, o site pede para não entrar no Google.
export const siteUrl = process.env.SITE_URL?.replace(/\/$/, "") || null;
export const contactEmail = process.env.CONTACT_EMAIL || null;
