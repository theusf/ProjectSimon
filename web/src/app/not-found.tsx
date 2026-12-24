import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="font-semibold text-2xl">Página não encontrada</h1>
      <Link href="/" className="link font-semibold text-accent-strong">
        Buscar ONGs
      </Link>
    </div>
  );
}
