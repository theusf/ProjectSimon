"use client";

// Aparece se a área da ONG não conseguir falar com o banco. A busca não depende dele.
export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="font-bold text-2xl">Não foi possível abrir esta página agora</h1>
      <p>Tente de novo em alguns minutos.</p>
      <a href="/" className="font-semibold text-green-800 underline">
        Buscar ONGs
      </a>
    </div>
  );
}
