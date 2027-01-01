// Endereço público, como https://exemplo.com.br. Sem ele, o site pede para não entrar no Google.
export const siteUrl = process.env.SITE_URL?.replace(/\/$/, "") || null;
export const contactEmail = process.env.CONTACT_EMAIL || null;

// Projeto do Microsoft Clarity (gravação de visitas). Vazio, nada é gravado nem citado na Privacidade.
export const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
