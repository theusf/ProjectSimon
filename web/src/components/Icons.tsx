import type { ReactNode } from "react";

// Todos os ícones no mesmo traço: contorno fino, na cor do texto. Tamanho pelo className.
type Props = { className?: string };

const Icon = ({ className = "size-5", children }: Props & { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const SearchIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="10.5" cy="10.5" r="7" />
    <path d="m15.5 15.5 5.5 5.5" />
  </Icon>
);

export const PinIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M12 21.5s7.5-6.6 7.5-12a7.5 7.5 0 0 0-15 0c0 5.4 7.5 12 7.5 12Z" />
    <circle cx="12" cy="9.5" r="2.75" />
  </Icon>
);

// Coração com aperto de mãos: "heart-handshake" do Lucide (licença ISC).
export const OngIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
  </Icon>
);

export const NearIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m3 11 19-9-9 19-2-8-8-2Z" />
  </Icon>
);
