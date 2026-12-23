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

`npm run dev` cria os índices que faltam no banco da `MONGODB_URI` quando uma página que usa o banco abre.
Em produção a aplicação não cria índices. Se for usar outro banco lá, crie-os uma vez (mongosh):

```js
db.ongs.createIndex({ location: "2dsphere" });
db.ongs.createIndex({ cnpj: 1 }, { unique: true });
db.users.createIndex({ email: 1 }, { unique: true });
db.sessions.createIndex({ tokenHash: 1 }, { unique: true });
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
db.payments.createIndex({ providerPaymentId: 1 }, { unique: true });
```

```bash
npx wrangler login
npx wrangler secret put MONGODB_URI
npm run deploy
```

O login calcula o hash da senha (scrypt), cerca de 135 ms de CPU em um teste local. O plano gratuito do
Workers limita a 10 ms por requisição, então entrar e cadastrar podem falhar nele com o erro 1102.

No Atlas, o acesso de rede precisa aceitar os IPs do Cloudflare, que variam. Use uma senha forte
e um usuário com permissão só neste banco. Para `npm run preview`, coloque a URI em `.dev.vars`.

Ainda falta: fotos dos animais, recuperação de senha, pagamento e painel de aprovação.
O MER está em `../docs/MER.md`.
