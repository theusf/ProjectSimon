// Entrada só da homologação: ninguém passa sem estar na lista do secret HOMOLOG_IP do Worker.
// Com * na lista, abre para qualquer pessoa.
import { network } from "./src/lib/bait";
import app from "./worker.js";

export * from "./worker.js";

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
