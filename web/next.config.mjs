// Cabeçalhos de segurança de todas as páginas. Ninguém pode abrir o Padrinho dentro de outra página.
const headers = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "geolocation=(self), camera=(), microphone=()" },
  { key: "Strict-Transport-Security", value: "max-age=15552000" },
];

export default {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
};
