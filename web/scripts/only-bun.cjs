// Bloqueia npm/yarn/pnpm: este projeto só é instalado com Bun.
if (!/^bun\//.test(process.env.npm_config_user_agent || "")) {
  console.error("\n  Este projeto usa Bun. Rode: bun install\n");
  process.exit(1);
}
