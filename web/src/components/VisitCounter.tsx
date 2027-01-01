import { clarityId } from "@/lib/site";

// Conta as visitas no Cloudflare e grava o uso do site no Microsoft Clarity, os dois sem cookies.
// Só a produção define os códigos, que são públicos.
const token = process.env.NEXT_PUBLIC_ANALYTICS_TOKEN;

// Fica fora da gravação quem está na Europa, onde a lei exige perguntar antes, e quem abre um
// link antigo com a localização no endereço.
const recorder = `
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  if (zone.startsWith("Europe/") || /[?&]lat=/.test(location.search + document.referrer)) return;
  window.clarity = function () { (clarity.q = clarity.q || []).push(arguments); };
  const tag = document.createElement("script");
  tag.async = true;
  // Recusa os cookies. Só vale depois que o Clarity começa: antes do onload, ele ignora o pedido.
  tag.onload = () => clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  tag.src = "https://www.clarity.ms/tag/${clarityId}";
  document.body.append(tag);`;

// Abrir o site com ?contar=nao desliga o contador e a gravação naquele navegador; ?contar=sim liga de novo.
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
  document.body.append(beacon);${clarityId ? recorder : ""}
})()`;

export function VisitCounter() {
  // biome-ignore lint/security/noDangerouslySetInnerHtml: texto fixo, sem dados de fora.
  return token ? <script dangerouslySetInnerHTML={{ __html: script }} /> : null;
}
