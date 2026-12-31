import Link from "next/link";
import { Fragment } from "react";

// O caminho até a página, só com as páginas acima dela.
export function Breadcrumb({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <nav aria-label="Você está em" className="text-muted text-sm">
      {trail.map(([name, path], index) => (
        <Fragment key={path}>
          {index > 0 && <span aria-hidden="true"> › </span>}
          <Link href={path} className="underline-offset-2 hover:underline">
            {name}
          </Link>
        </Fragment>
      ))}
    </nav>
  );
}
