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

export const ShareIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M12 15V3.5M8 7l4-3.5L16 7M7 11H5.5v9.5h13V11H17" />
  </Icon>
);

export const CheckIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

export const CalendarIcon = (props: Props) => (
  <Icon {...props}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8.5 3v4M15.5 3v4" />
  </Icon>
);

export const ClockIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.5 2" />
  </Icon>
);

export const GlobeIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18" />
  </Icon>
);

export const InstagramIcon = (props: Props) => (
  <Icon {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7v.01" />
  </Icon>
);

export const ChatIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4 20.5 5.3 16A8.5 8.5 0 1 1 8.5 19.3Z" />
  </Icon>
);

export const DocumentIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6" />
  </Icon>
);

export const PawIcon = (props: Props) => (
  <Icon {...props}>
    <ellipse cx="5.5" cy="11.5" rx="1.7" ry="2.3" />
    <ellipse cx="9.7" cy="6.8" rx="1.7" ry="2.4" />
    <ellipse cx="14.3" cy="6.8" rx="1.7" ry="2.4" />
    <ellipse cx="18.5" cy="11.5" rx="1.7" ry="2.3" />
    <path d="M12 12c2.6 0 5 3 5 5.3 0 1.7-1.3 2.5-2.6 2.2-1.6-.4-3.2-.4-4.8 0-1.3.3-2.6-.5-2.6-2.2 0-2.3 2.4-5.3 5-5.3Z" />
  </Icon>
);

export const HomeIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m4 11.5 8-7.5 8 7.5M6 10v10h12V10M10 20v-5h4v5" />
  </Icon>
);

export const VolunteerIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="9" cy="8" r="3.3" />
    <path d="M3 20c0-4 2.7-6 6-6s6 2 6 6M18 8v6M15 11h6" />
  </Icon>
);

export const HeartIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z" />
  </Icon>
);

export const BowlIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4 12h16l-2 7H6ZM7 12a5 5 0 0 1 10 0" />
  </Icon>
);

export const RepeatIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M20 11A8 8 0 0 0 5.5 7.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 3.5L20 15M20 20v-5h-5" />
  </Icon>
);

export const CardIcon = (props: Props) => (
  <Icon {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="8.5" cy="11" r="2" />
    <path d="M5.5 16c.5-1.5 1.5-2 3-2s2.5.5 3 2M14.5 10h3.5M14.5 14h3.5" />
  </Icon>
);

export const BagIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M5 8h14l-1 12H6ZM9 8a3 3 0 0 1 6 0" />
  </Icon>
);

export const TicketIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4 6.5h16V10a2 2 0 0 0 0 4v3.5H4V14a2 2 0 0 0 0-4ZM14 6.5v11" />
  </Icon>
);

export const MegaphoneIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4 10v4h3l9 5V5l-9 5ZM19.5 9.5a4 4 0 0 1 0 5" />
  </Icon>
);
