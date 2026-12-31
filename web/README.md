# Simon (web)

Use **Bun** (>= 1.5). `npm`, `yarn` e `pnpm` são bloqueados no `preinstall`.

```bash
cp .env.example .env.local   # aponte para seu MongoDB
bun install
bun dev
```

ONGs nascem com `status: "pending"`. Para aprovar, no mongosh:

```js
db.ongs.updateOne({ tradeName: "Nome da ONG" }, { $set: { status: "approved" } });
```

ONG sem site próprio: ponha o logo em `public/logos/` e use `logoUrl: "/logos/nome.png"`.

## Como funciona

As páginas públicas (início, cidade e ONG) são geradas no build com as ONGs `approved` do banco. A busca
roda no navegador. Por isso, **aprovar ou mudar uma ONG só aparece no site depois de um novo deploy**.
Só a área da ONG (`/entrar`, `/ongs/nova`, `/painel`) usa o banco com o site no ar.

A senha passa por PBKDF2 (600 mil iterações) no navegador, e o servidor guarda só um hash do resultado.

## Blog

Cada artigo é um componente em `src/posts/`, com os dados (categoria, foto, datas) em `src/posts/index.ts`. A página
do artigo, a da categoria (`/blog/categoria/...`), o sitemap e "Mais no blog" saem dessa lista. As lojas parceiras ficam
em `src/lib/partners.ts`; vazia, a caixa de compras não aparece.

## HeroUI

Os componentes e estilos vêm do [HeroUI v3](https://heroui.com/en/docs/react/getting-started/design-principles).
Antes de criar um componente ou repetir classes, veja se ele já tem um pronto.

- Cores, bordas e cantos: variáveis no `:root` de `src/app/globals.css`, como `--accent` e `--field-border`.
- Ajuste que vale para o site todo: classe BEM do HeroUI em `@layer components`, no mesmo arquivo. Assim, uma
  classe do Tailwind no componente ainda ganha dela.
- O que não tem interação (links, títulos, etiquetas) usa só as classes, como `link link--accent`,
  `typography--h3` e `chip chip--lg`: o visual é o mesmo, sem JavaScript a mais. Botões e campos usam o componente.

## Cloudflare (Workers)

1. Em `.env.local`, preencha `MONGODB_URI`, `DB_USER` e `DB_PASS`. O build lê o banco do seu computador,
   então seu IP precisa estar liberado no Atlas.
2. Preencha `SITE_URL` quando o site puder aparecer no Google. Vazio, ele pede para não ser indexado.
3. Preencha `CONTACT_EMAIL` para ONGs pedirem correção ou remoção. Vazio, as páginas ficam sem contato e `/contato` não existe.
4. A chave Pix da página "Apoie o projeto" fica em `src/lib/pix.ts`. O QR code sai dela.

```bash
bunx wrangler login
bun run deploy
```

- O OpenNext não tem suporte completo a Windows. Se o build falhar, use o WSL.
- O build copia as variáveis do `.env.local` para dentro do Worker. Elas não ficam públicas, mas use um
  usuário do banco com permissão só no `simon`.
- Para a área da ONG funcionar no ar, o Atlas precisa aceitar os IPs do Cloudflare, que variam.
  Até lá, o link "SOU ONG" fica fora do topo (`src/app/layout.tsx`), mas `/entrar` continua existindo.
- O plano gratuito permite 10 ms de CPU por requisição. As páginas públicas cabem; a área da ONG abre
  uma conexão com o banco a cada acesso e pode passar do limite (erro 1102).

- Páginas isca (`src/lib/bait.ts`): o robô que ignora o `robots.txt` e abre uma delas fica 24 horas sem acessar o site.
  Para liberar um IP antes, apague o registro no KV `padrinho-banidos`.

## Produção

O site aberto é o Worker `padrinho`, publicado só pela GitHub Action "Produção"
(`.github/workflows/producao.yml`), no botão **Run workflow**. Merge na `main` não mexe nele.

- Usa as mesmas ONGs da homologação (KV `padrinho-homolog`), sem anúncios e sem login.
- O endereço é o grátis do Cloudflare, e o site pode aparecer no Google.
- A área da ONG não funciona lá, porque o banco não é usado.

## Homologação

Todo merge na `main` que mexe em `web/` publica o Worker `padrinho-homolog` pela GitHub Action
"Homologação" (`.github/workflows/homolog.yml`). Também dá para rodar pelo botão **Run workflow**.

- Os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` ficam no repositório. Sem eles, a Action
  testa o build e não publica.
- **Só abre com login do Cloudflare Access**, para os e-mails liberados no aplicativo "Padrinho homologação"
  (Zero Trust > Access). O login é ligado ao Worker e não muda com o deploy.
- O secret `HOMOLOG_IP` do Worker é uma segunda trava: fica em `*`, porque quem barra é o login. Vazio, fecha
  para todos; com IPs separados por vírgula, abre só para eles.
- As ONGs vêm da chave `ongs` do KV `padrinho-homolog`, no Cloudflare (`scripts/seed-homolog.ts`). O Atlas não é
  usado: mudança no banco não chega lá sozinha, e a área da ONG não funciona.
- Os espaços de publicidade mostram anúncios de teste do Google (`NEXT_PUBLIC_TEST_ADS=1`, posto pela Action), que
  não pertencem a nenhuma conta. Sem a variável, os espaços somem.

`bun dev` cria os índices que faltam no banco da `MONGODB_URI` quando uma página que usa o banco abre.

Ainda falta: recuperação de senha, limite de tentativas de login, pagamento e painel de aprovação.
O MER está em `../docs/MER.md`.

## Licença

Todos os direitos reservados: veja [`../LICENSE`](../LICENSE).
