// Nome aproximado do lugar ("Cambuí, Campinas"), só para mostrar no campo de busca.
// O serviço é gratuito e sem chave, mas só aceita a localização atual do próprio aparelho:
// nunca chame no servidor nem com coordenadas que vieram de um link.
export async function placeName(lat: string, lng: string) {
  const query = new URLSearchParams({ latitude: lat, longitude: lng, localityLanguage: "pt" });
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?${query}`,
      { referrerPolicy: "no-referrer", signal: AbortSignal.timeout(5_000) },
    );
    if (!response.ok) return "";
    const { locality, city } = await response.json();
    return [...new Set([locality, city].filter(Boolean))].join(", ");
  } catch {
    return ""; // Sem o nome, a busca funciona igual.
  }
}
