import type { ReactNode } from "react";

// Espaço reservado: o script do anúncio entra aqui quando houver conta no Google AdSense.
const AdSlot = ({ className }: { className: string }) => (
  <aside
    aria-label="Publicidade"
    className={`place-items-center rounded-2xl border border-dashed text-muted text-sm ${className}`}
  >
    Espaço para anúncio
  </aside>
);

// Só para páginas públicas com conteúdo: o Google não permite anúncios em telas vazias ou de login.
// `fit`: ocupa a altura que sobra na tela, em vez de crescer com o conteúdo.
export function WithAds({ children, fit = false }: { children: ReactNode; fit?: boolean }) {
  if (fit) {
    return (
      <>
        <div className="flex min-h-0 flex-1 gap-8">
          <div className="min-w-0 flex-1">{children}</div>
          <AdSlot className="hidden w-40 shrink-0 xl:grid" />
        </div>
        <AdSlot className="grid h-14 shrink-0" />
      </>
    );
  }
  return (
    <>
      <div className="flex items-start gap-8">
        <div className="min-w-0 flex-1">{children}</div>
        <AdSlot className="sticky top-4 hidden h-[600px] w-40 shrink-0 xl:grid" />
      </div>
      <AdSlot className="mt-8 grid h-24" />
    </>
  );
}
