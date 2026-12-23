# Simon (web)

```bash
cp .env.example .env.local   # aponte para seu MongoDB
npm install
npm run dev
```

ONGs nascem com `status: "pending"`. Para aprovar, no mongosh:

```js
db.ongs.updateOne({ cnpj: "00000000000000" }, { $set: { status: "approved" } });
```

## Cloudflare (Workers)

Crie os índices uma vez no Atlas (mongosh). A aplicação não os cria sozinha:

```js
db.ongs.createIndex({ location: "2dsphere" });
db.ongs.createIndex({ cnpj: 1 }, { unique: true });
db.users.createIndex({ email: 1 }, { unique: true });
db.payments.createIndex({ providerPaymentId: 1 }, { unique: true });
```

```bash
npx wrangler login
npx wrangler secret put MONGODB_URI
npm run deploy
```

No Atlas, o acesso de rede precisa aceitar os IPs do Cloudflare, que variam. Use uma senha forte
e um usuário com permissão só neste banco. Para `npm run preview`, coloque a URI em `.dev.vars`.

Ainda falta: login, cadastro de animais, pagamento e painel de aprovação.
O MER está em `../docs/MER.md`.
