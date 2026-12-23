import type { SVGProps } from "react";

const variants = {
  patinha: (
    <>
      <circle cx="3.8" cy="9.4" r="2.1" />
      <circle cx="8.7" cy="5.6" r="2.3" />
      <circle cx="15.3" cy="5.6" r="2.3" />
      <circle cx="20.2" cy="9.4" r="2.1" />
      <path d="M5.6 21c-2 0-3-1.8-2.2-3.7l2-4.5L9 15.2l3-4.4 3 4.4 3.6-2.4 2 4.5c.8 1.9-.2 3.7-2.2 3.7-2.2 0-4.1-.8-6.4-.8s-4.2.8-6.4.8Z" />
    </>
  ),
  trio: (
    <>
      <ellipse cx="5.2" cy="8.4" rx="2.1" ry="2.7" transform="rotate(-28 5.2 8.4)" />
      <ellipse cx="12" cy="5.4" rx="2.3" ry="3" />
      <ellipse cx="18.8" cy="8.4" rx="2.1" ry="2.7" transform="rotate(28 18.8 8.4)" />
      <path d="M5.6 21c-2 0-3-1.8-2.2-3.7l2-4.5L9 15.2l3-4.4 3 4.4 3.6-2.4 2 4.5c.8 1.9-.2 3.7-2.2 3.7-2.2 0-4.1-.8-6.4-.8s-4.2.8-6.4.8Z" />
    </>
  ),
  contorno: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <circle cx="3.8" cy="9.4" r="1.6" />
        <circle cx="8.7" cy="5.6" r="1.8" />
        <circle cx="15.3" cy="5.6" r="1.8" />
        <circle cx="20.2" cy="9.4" r="1.6" />
        <path d="M5.6 21c-2 0-3-1.8-2.2-3.7l2-4.5L9 15.2l3-4.4 3 4.4 3.6-2.4 2 4.5c.8 1.9-.2 3.7-2.2 3.7-2.2 0-4.1-.8-6.4-.8s-4.2.8-6.4.8Z" />
      </g>
    </>
  ),
};

// Troque o padrão aqui para testar em todo o app.
const DEFAULT: keyof typeof variants = "patinha";

// Coroa do Simon. Herda a cor do texto; tamanho via width/height ou className.
export function CrownIcon({
  variant = DEFAULT,
  ...props
}: SVGProps<SVGSVGElement> & { variant?: keyof typeof variants }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1.25em"
      height="1.25em"
      aria-hidden="true"
      {...props}
    >
      {variants[variant]}
    </svg>
  );
}
