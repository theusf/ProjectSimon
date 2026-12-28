// Entrada só da homologação: ninguém passa sem estar na lista do secret HOMOLOG_IP do Worker.
// Com * na lista, abre para qualquer pessoa.
import app from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

// Em IPv6, o fim do endereço muda sozinho; os 4 primeiros blocos identificam a rede da casa.
function network(ip) {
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

export default {
  fetch(request, env, ctx) {
    const ip = request.headers.get("cf-connecting-ip") ?? "";
    const allowed = (env.HOMOLOG_IP ?? "").split(/[\s,]+/).filter(Boolean);
    const open = allowed.includes("*");
    if (open || (ip && allowed.some((item) => network(item) === network(ip)))) {
      return app.fetch(request, env, ctx);
    }
    return new Response(`Homologação fechada.\nSeu IP é ${ip}\n`, {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex",
      },
    });
  },
};
