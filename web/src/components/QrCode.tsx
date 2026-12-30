import { encode } from "uqr";
import { CatCrown } from "./Logo";

// Espaço da coroa no meio, em fração do lado. Tapa cerca de 5% do código; a correção "H" aguenta até 30%.
const HOLE = { width: 0.28, height: 0.2 };

// Desenhado no servidor: não leva JavaScript para o navegador.
export function QrCode({ text, label }: { text: string; label: string }) {
  const { data, size } = encode(text, { border: 2, ecc: "H" });
  const inHole = (position: number, share: number) =>
    Math.abs(position + 0.5 - size / 2) < (size * share) / 2;
  const path = data
    .flatMap((row, y) =>
      row.map((dark, x) =>
        dark && !(inHole(x, HOLE.width) && inHole(y, HOLE.height)) ? `M${x} ${y}h1v1h-1z` : "",
      ),
    )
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
      <CatCrown className="absolute text-4xl" />
    </div>
  );
}
