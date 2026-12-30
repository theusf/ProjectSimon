// Chave Pix para apoiar o projeto. É o único lugar para preencher ou trocar.
// Telefone vai com +55 e CPF só com números.
export const pixKey = "db669ed7-e8a6-48dc-b3d6-cea1c219008e";

const field = (id: string, value: string) =>
  `${id}${String(value.length).padStart(2, "0")}${value}`;

// CRC16-CCITT, exigido no fim do código.
function crc16(text: string) {
  let crc = 0xffff;
  for (const char of text) {
    crc ^= char.charCodeAt(0) << 8;
    for (let bit = 0; bit < 8; bit++)
      crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

// Texto do QR code no padrão do Banco Central (BR Code), sem valor: quem paga escolhe.
// O nome de quem recebe aparece no app do banco, que o busca pela chave.
export function pixCode(key: string) {
  if (!key) throw new Error("Preencha pixKey em src/lib/pix.ts");
  const code = [
    field("00", "01"),
    field("26", field("00", "br.gov.bcb.pix") + field("01", key)),
    field("52", "0000"),
    field("53", "986"),
    field("58", "BR"),
    field("59", "PADRINHO"),
    field("60", "CAMPINAS"),
    field("62", field("05", "***")),
    "6304",
  ].join("");
  return code + crc16(code);
}
