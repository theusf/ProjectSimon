import type { SVGProps } from "react";

// Coroa-patinha do Simon. Herda a cor do texto; tamanho via className.
export function CrownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1.25em"
      height="1.25em"
      aria-hidden="true"
      {...props}
    >
      <circle cx="3.8" cy="9.4" r="2.1" />
      <circle cx="8.7" cy="5.6" r="2.3" />
      <circle cx="15.3" cy="5.6" r="2.3" />
      <circle cx="20.2" cy="9.4" r="2.1" />
      <path d="M5.6 21c-2 0-3-1.8-2.2-3.700L5.400 12.800l3.600 2.400 3-4.400 3 4.400 3.600-2.400 2 4.500C21.400 19.2 20.400 21 18.4 21c-2.200 0-4.100-.8-6.400-.8s-4.200.8-6.4.8Z" />
    </svg>
  );
}
