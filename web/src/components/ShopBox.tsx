import { activePartners } from "@/lib/partners";

// Única parte paga do artigo: o aviso vem antes dos links, e o Google sabe que são patrocinados.
export function ShopBox() {
  if (activePartners.length === 0) return null;
  return (
    <aside aria-label="Publicidade" className="flex flex-col gap-3 rounded-xl border p-4">
      <p className="text-muted text-sm">
        <b className="font-semibold">Publicidade.</b> O Padrinho recebe uma comissão se você comprar
        por estes links.
      </p>
      <div className="flex flex-wrap gap-2">
        {activePartners.map(({ name, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="button button--primary"
          >
            Ver na {name}
          </a>
        ))}
      </div>
    </aside>
  );
}
