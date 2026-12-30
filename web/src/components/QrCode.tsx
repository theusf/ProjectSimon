import { encode } from "uqr";
import { CatCrown } from "./Logo";

// Desenhado no servidor: não leva JavaScript para o navegador.
export function QrCode({ text, label }: { text: string; label: string }) {
  const { data, size } = encode(text, { border: 2, ecc: "H" });
  const path = data
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");
  return (
    <div
      role="img"
      aria-label={label}
      className="relative grid size-60 place-items-center rounded-xl border bg-white text-black"
    >
      <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" aria-hidden="true">
        <path d={path} fill="currentColor" />
      </svg>
      {/* Tapa cerca de 6% do código. A correção "H" aguenta até 30%. */}
      <span className="absolute rounded-xl bg-white p-1.5">
        <CatCrown className="text-4xl" />
      </span>
    </div>
  );
}
