import type { ReactNode } from "react";
import { TestAd } from "./TestAd";

// Só a homologação liga os anúncios de teste. Os de verdade entram aqui quando houver conta no Google AdSense.
const testing = process.env.NEXT_PUBLIC_TEST_ADS === "1";

const AdSlot = ({ className, children }: { className: string; children: ReactNode }) => (
  <aside
    aria-label="Publicidade"
    className={`place-items-center ${testing ? "" : "rounded-2xl border border-dashed text-muted text-sm"} ${className}`}
  >
    {testing ? children : "Espaço para anúncio"}
  </aside>
);

// Só para páginas públicas com conteúdo: o Google não permite anúncios em telas vazias ou de login.
export function WithAds({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex items-start gap-8">
        <div className="min-w-0 flex-1">{children}</div>
        <AdSlot className="sticky top-4 hidden h-[600px] w-40 shrink-0 xl:grid">
          <TestAd size={[160, 600]} query="(min-width: 80rem)" />
        </AdSlot>
      </div>
      <AdSlot className="mt-8 grid h-24 max-md:hidden">
        <TestAd size={[728, 90]} query="(min-width: 48rem)" />
      </AdSlot>
      <AdSlot className="mt-8 grid h-[250px] md:hidden">
        <TestAd size={[300, 250]} query="(max-width: 47.99rem)" />
      </AdSlot>
    </>
  );
}
