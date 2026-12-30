import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="typography--h3">Página não encontrada</h1>
      <Link href="/" className="link link--accent">
        Buscar ONGs
      </Link>
    </div>
  );
}
