import { encode } from "uqr";

// Desenhado no servidor: não leva JavaScript para o navegador.
export function QrCode({ text, label }: { text: string; label: string }) {
  const { data, size } = encode(text, { border: 2 });
  const path = data
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className="size-48 rounded-xl border bg-white text-black"
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
