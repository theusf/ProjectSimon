// Tamanho pelo font-size (className); cor e espaço em globals.css.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <span className="sr-only">Padrinho</span>
      <span aria-hidden="true">PADRINHO</span>
    </span>
  );
}
