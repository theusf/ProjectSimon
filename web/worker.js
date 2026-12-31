// Entrada do site: barra os robôs que caíram nas páginas isca e entrega o resto ao Next.
import app from "./.open-next/worker.js";
import { baitPage, ban, bannedPage, isBait, isBanned } from "./src/lib/bait";

export * from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    if (isBait(request.url)) {
      if (await isBanned(request, env.BANS)) return bannedPage();
      await ban(request, env.BANS);
      return baitPage();
    }
    // Ao mesmo tempo, para a consulta não atrasar a página.
    const [banned, page] = await Promise.all([
      isBanned(request, env.BANS),
      app.fetch(request, env, ctx),
    ]);
    return banned ? bannedPage() : page;
  },
};
