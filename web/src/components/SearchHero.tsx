import type { ReactNode } from "react";

// Patinhas, ossos, casinhas e gatos em cinza claro, desenhados aqui, atrás do título e da busca.
function PetPattern() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full text-neutral-500 opacity-20"
      fill="currentColor"
    >
      <defs>
        <g id="pata">
          <ellipse cx="5" cy="11" rx="2.6" ry="3.6" transform="rotate(-25 5 11)" />
          <ellipse cx="11.5" cy="6" rx="2.8" ry="4" />
          <ellipse cx="19.5" cy="6" rx="2.8" ry="4" />
          <ellipse cx="26" cy="11" rx="2.6" ry="3.6" transform="rotate(25 26 11)" />
          <path d="M15.5 13c4 0 8.5 5.5 8.5 9.5 0 3-2.5 4-4.5 4-1.5 0-2.5-.8-4-.8s-2.5.8-4 .8c-2 0-4.5-1-4.5-4 0-4 4.5-9.5 8.5-9.5Z" />
        </g>
        <g id="osso">
          <rect x="6" y="6" width="24" height="7" rx="2" />
          <circle cx="6" cy="6" r="4.5" />
          <circle cx="6" cy="13" r="4.5" />
          <circle cx="30" cy="6" r="4.5" />
          <circle cx="30" cy="13" r="4.5" />
        </g>
        <path id="gato" d="M3 2l7 5a14 14 0 0 1 10 0l7-5v14a12 11 0 0 1-24 0Z" />
        <path id="casa" d="M16 1 1 14h4v14h7v-8a4 4 0 0 1 8 0v8h7V14h4Z" />
        <pattern id="pets" width="220" height="150" patternUnits="userSpaceOnUse">
          <use href="#pata" transform="translate(14 14) rotate(-14 15 14)" />
          <use href="#osso" transform="translate(118 20) rotate(18 18 10)" />
          <use href="#gato" transform="translate(66 62) rotate(8 15 14)" />
          <use href="#casa" transform="translate(168 78)" />
          <use href="#pata" transform="translate(112 106) rotate(22 15 14)" />
          <use href="#osso" transform="translate(8 108) rotate(-24 18 10)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pets)" />
    </svg>
  );
}

export function SearchHero({
  title,
  intro,
  className = "",
  children,
}: {
  title: string;
  intro?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`relative overflow-hidden shrink-0 rounded-2xl bg-neutral-50 px-4 py-4 [@media(min-height:56rem)]:md:py-10 ${className}`}
    >
      <PetPattern />
      <div className="relative flex flex-col gap-3">
        <h1 className="text-balance text-center font-semibold text-2xl md:text-3xl">{title}</h1>
        {intro && <p className="text-center">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
