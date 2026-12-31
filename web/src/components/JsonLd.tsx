import { siteUrl } from "@/lib/site";

type Json = Record<string, unknown>;

// Dados estruturados (schema.org) que o Google lê. Sem SITE_URL não há endereço completo, então somem.
export function JsonLd({ graph }: { graph: (url: string) => Json[] }) {
  if (!siteUrl) return null;
  const data = { "@context": "https://schema.org", "@graph": graph(siteUrl) };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON nosso, com "<" escapado
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const itemList = (
  url: string,
  name: string,
  ongs: { name: string; slug: string }[],
): Json => ({
  "@type": "ItemList",
  name,
  numberOfItems: ongs.length,
  itemListElement: ongs.map((ong, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: ong.name,
    url: `${url}/ongs/${ong.slug}`,
  })),
});

// O caminho até a página, como ["ONGs em Campinas", "/campinas"].
export const breadcrumb = (url: string, trail: [name: string, path: string][]): Json => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Padrinho", ""], ...trail].map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: `${url}${path}`,
  })),
});
