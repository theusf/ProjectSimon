import Link from "next/link";
import type { ReactNode } from "react";

// Link no meio do texto: página do Padrinho ("/ongs/...") ou site de fora.
export function PostLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link text-accent-strong">
      {children}
    </Link>
  );
}
