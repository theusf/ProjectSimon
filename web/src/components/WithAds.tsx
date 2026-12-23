import type { ReactNode } from "react";

// Espaço reservado: o script do anúncio entra aqui quando houver conta no Google AdSense.
const AdSlot = ({ className }: { className: string }) => (
  <aside
    aria-label="Publicidade"
    className={`place-items-center rounded-2xl border border-dashed text-neutral-600 text-sm ${className}`}
  >
    Espaço para anúncio
  </aside>
);

// Só para páginas públicas com conteúdo: o Google não permite anúncios em telas vazias ou de login.
export function WithAds({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex items-start gap-8">
        <div className="min-w-0 flex-1">{children}</div>
        <AdSlot className="sticky top-4 hidden h-[600px] w-40 shrink-0 xl:grid" />
      </div>
      <footer>
        <AdSlot className="mt-8 grid h-24" />
      </footer>
    </>
  );
}
