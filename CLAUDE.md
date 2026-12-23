# Projeto SIMON

## Commits

Use **Conventional Commits + Gitmoji**, em português:

```
<emoji> <tipo>(<escopo opcional>): <descrição no imperativo, minúscula, sem ponto>
```

- O emoji Unicode (não o `:codigo:`) vem primeiro, escolhido em `.claude/gitmoji.md` (cópia local somente leitura de https://gitmoji.dev).
- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Escopo = pasta/área: `web`, `backend`, `frontend`, `docs`.
- Mudança que quebra compatibilidade: `!` após o tipo e rodapé `BREAKING CHANGE:`.

Exemplos:
- `✨ feat(web): adiciona cadastro de animais`
- `🐛 fix(web): corrige redirecionamento após login`
- `🔧 chore(web): lê credenciais do banco de DB_USER/DB_PASS`
- `📝 docs: atualiza README`

## Gerenciador de pacotes (web)

Use só **Bun**: `bun install`, `bun dev`, `bun run <script>`, `bunx <pacote>`. Nunca npm/npx/yarn/pnpm, nem crie `package-lock.json`. O lockfile é `web/bun.lock`.
