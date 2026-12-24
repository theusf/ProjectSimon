// Espaço de cada letra (em) para as vizinhas quase se encostarem na Erica One.
const LETTERS = [
  { char: "P", gap: 0 },
  { char: "A", gap: -0.055 },
  { char: "D", gap: -0.016 },
  { char: "R", gap: -0.031 },
  { char: "I", gap: -0.017 },
  { char: "N", gap: -0.032 },
  { char: "H", gap: -0.032 },
  { char: "O", gap: -0.015 },
];

// Tamanho pelo font-size (className). A sombra de cada letra fica em globals.css.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <span className="sr-only">Padrinho</span>
      <span aria-hidden="true">
        {LETTERS.map(({ char, gap }) => (
          <span key={char} style={{ marginLeft: `${gap}em` }}>
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
