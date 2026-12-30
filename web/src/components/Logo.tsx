const INK = "#22272b";

// Coroa-gato do Padrinho. O dourado é mais fechado que um amarelo puro de propósito.
export function CatCrown({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="54 246 1146 754"
      className={`h-[1.05em] w-auto shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        fill={INK}
        stroke={INK}
        strokeWidth="10"
        strokeLinejoin="round"
        d="M65 378L398 592L588 401L667 473L711 462L834 586L1189 258Q1110 600 1057 964Q660 885 277 988Q190 700 65 378Z"
      />
      <path
        fill="#e2a32b"
        d="M133 462L400 637L591 449L659 508L703 497L834 634L1134 354Q1070 630 1025 923Q660 850 300 944Z"
      />
      <path
        stroke={INK}
        strokeWidth="37"
        strokeLinecap="round"
        d="M312 688L510 729M308 782L498 773M343 873L516 816M964 684L768 727M976 778L784 772M948 870L769 815"
      />
      <ellipse fill={INK} cx="643.5" cy="770" rx="47" ry="45" />
    </svg>
  );
}

// Tamanho pelo font-size (className): a coroa acompanha as letras.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex items-center gap-[0.22em] font-brand font-normal ${className}`}
      style={{ lineHeight: 0.67 }}
    >
      <CatCrown />
      Padrinho
    </span>
  );
}
