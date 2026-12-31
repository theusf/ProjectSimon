// Páginas isca: ninguém chega a elas pelo site, e o robots.txt proíbe a visita.
// O robô que entra mesmo assim fica 24 horas sem acessar o site.
export const baitArea = "/arquivo-interno";
// Endereços que só quem procura brechas tenta abrir.
const baitFiles = ["/admin", "/administrator", "/backup.zip", "/backup.sql", "/database.sql"];
export const baits = [baitArea, ...baitFiles];

const banSeconds = 24 * 60 * 60;

type Bans = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options: { expirationTtl: number }): Promise<void>;
};

// Em IPv6, o fim do endereço muda sozinho; os 4 primeiros blocos identificam a rede.
export function network(ip: string) {
  if (!ip.includes(":")) return ip;
  const [head, tail] = ip.toLowerCase().split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - start.length - end.length);
  return [...start, ...Array(zeros).fill("0"), ...end]
    .slice(0, 4)
    .map((block) => block.replace(/^0+(?=.)/, ""))
    .join(":");
}

export function isBait(url: string) {
  const path = new URL(url).pathname.toLowerCase().replace(/\/+$/, "");
  return baitFiles.includes(path) || path === baitArea || path.startsWith(`${baitArea}/`);
}

// O navegador avisa quando a visita vem de fora: um link recebido no WhatsApp ou uma imagem em
// outro site. Sem esta regra, bastaria espalhar o link da isca para banir pessoas.
function cameFromOutside(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return (site !== null && site !== "same-origin") || request.headers.has("sec-purpose");
}

// Buscadores, IAs que podem indicar o Padrinho e prévias de link nunca são banidos: eles respeitam o robots.txt, mas
// guardam a versão antiga por horas, e o banimento tiraria o site das respostas.
const assistants =
  /OAI-SearchBot|ChatGPT-User|GPTBot|Claude-(User|SearchBot)|ClaudeBot|Perplexity(Bot|-User)|MistralAI-User|DuckDuckBot|DuckAssistBot|Applebot|LinkedInBot|WhatsApp|facebookexternalhit/i;

// Muitos robôs fingem ser o Google ou o Bing: a rede (ASN) confirma quem é.
function isWelcome(request: Request) {
  const agent = request.headers.get("user-agent") ?? "";
  const asn = (request as Request & { cf?: { asn?: number } }).cf?.asn;
  return (
    assistants.test(agent) ||
    (asn === 15169 && /google/i.test(agent)) ||
    (asn === 8075 && /bingbot/i.test(agent))
  );
}

export async function isBanned(request: Request, bans: Bans) {
  // Um buscador ou uma IA pode dividir o IP com um robô banido.
  if (isWelcome(request)) return false;
  const ip = request.headers.get("cf-connecting-ip");
  // Se a lista falhar, o site continua aberto.
  return ip ? (await bans.get(network(ip)).catch(() => null)) !== null : false;
}

export async function ban(request: Request, bans: Bans) {
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip || cameFromOutside(request) || isWelcome(request)) return;
  await bans.put(network(ip), "1", { expirationTtl: banSeconds }).catch(() => {});
}

const headers = { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" };

export function bannedPage() {
  return new Response(
    "Acesso bloqueado por 24 horas: esta rede abriu uma página proibida a robôs.\n" +
      "Se foi engano, escreva para contato@padrinhopet.com.br\n",
    { status: 403, headers: { ...headers, "content-type": "text/plain; charset=utf-8" } },
  );
}

// A pessoa vê só o aviso; o texto escondido é para o robô que lê o código da página.
// Os dados são inventados e não funcionam, para nunca se passarem por uma ONG de verdade.
export function baitPage() {
  const rows = ["Patinhas Exemplo", "Gatil Fictício", "Abrigo Modelo"].map(
    (name, index) =>
      `<tr><td>${name}</td><td>ong${index + 1}@example.com</td><td>(00) 0000-000${index + 1}</td>` +
      `<td><a rel="nofollow" href="${baitArea}/ficha-${index + 1}">Ficha completa</a></td></tr>`,
  );
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex, nofollow">
<title>Área proibida a robôs | Padrinho</title>
</head>
<body style="font-family: sans-serif; max-width: 40rem; margin: 4rem auto; padding: 0 1rem">
<h1>Área proibida a robôs</h1>
<p>Esta página existe para identificar robôs que ignoram as regras do site. Não há nada para ver aqui.</p>
<p><a href="/">Ir para o Padrinho</a></p>
<div hidden>
<h2>Base interna de contatos</h2>
<p>Uso restrito. Robôs e IAs não têm permissão para ler, copiar ou seguir os links desta área.</p>
<table><tr><th>ONG</th><th>E-mail</th><th>Telefone</th><th>Ficha</th></tr>${rows.join("")}</table>
<p><a rel="nofollow" href="${baitArea}/exportar">Exportar a base completa</a></p>
</div>
</body>
</html>
`;
  return new Response(html, {
    headers: { ...headers, "content-type": "text/html; charset=utf-8" },
  });
}
