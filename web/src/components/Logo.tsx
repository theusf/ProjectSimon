// Tamanho pelo font-size (className). A altura da linha acompanha a das letras.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`block font-brand font-normal ${className}`} style={{ lineHeight: 0.67 }}>
      Padrinho
    </span>
  );
}
