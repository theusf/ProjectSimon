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

Ainda falta: login, cadastro de animais, pagamento e painel de aprovação.
O MER está em `../docs/MER.md`.
