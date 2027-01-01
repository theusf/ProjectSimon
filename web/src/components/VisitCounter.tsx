// Conta as visitas no Cloudflare, sem cookies. Só a produção define o código, que é público.
const token = process.env.NEXT_PUBLIC_ANALYTICS_TOKEN;

// Abrir o site com ?contar=nao desliga o contador naquele navegador; ?contar=sim liga de novo.
// spa: false conta só a abertura do site, e não cada busca.
const script = `(() => {
  const choice = new URLSearchParams(location.search).get("contar");
  let off = choice === "nao";
  try {
    if (off) localStorage.setItem("nao-contar", "1");
    if (choice === "sim") localStorage.removeItem("nao-contar");
    off = localStorage.getItem("nao-contar") === "1";
  } catch {}
  if (choice === "nao") alert(off ? "Pronto! Suas visitas neste navegador não serão contadas." : "Este navegador não deixou guardar a escolha.");
  if (choice === "sim") alert("Pronto! Suas visitas neste navegador voltam a ser contadas.");
  if (off) return;
  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = ${JSON.stringify(JSON.stringify({ token, spa: false }))};
  document.body.append(beacon);
})()`;

export function VisitCounter() {
  // biome-ignore lint/security/noDangerouslySetInnerHtml: texto fixo, sem dados de fora.
  return token ? <script dangerouslySetInnerHTML={{ __html: script }} /> : null;
}
