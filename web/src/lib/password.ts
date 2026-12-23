// Roda no navegador. O cálculo caro da senha é feito aqui, e o servidor nunca recebe a senha.
// 600 mil iterações de PBKDF2-SHA256: quem roubar o banco paga esse custo a cada tentativa.
export async function derivePassword(email: string, password: string) {
  const encode = (text: string) => new TextEncoder().encode(text);
  const key = await crypto.subtle.importKey("raw", encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const salt = encode(`me-apadrinha:${email.trim().toLowerCase()}`);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600_000 },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
