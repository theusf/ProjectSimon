import Link from "next/link";
import { Suspense } from "react";
import { Directory, DirectoryView } from "@/components/Directory";
import { JsonLd } from "@/components/JsonLd";
import { PostGrid } from "@/components/PostCard";
import { listOngs } from "@/lib/ongs";
import { listDate, loadRegion, regionPath } from "@/lib/region";
import { posts } from "@/posts";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const props = {
    ongs: await listOngs(),
    locate: true, // a busca perto da pessoa começa ao abrir o site
    title: "Encontre e ajude uma ONG perto de você",
  };
  const region = await loadRegion();
  return (
    <>
      <JsonLd
        graph={(url) => [
          {
            "@type": "WebSite",
            "@id": `${url}/#site`,
            name: "Padrinho",
            alternateName: ["Padrinho Pet", "padrinhopet.com.br"],
            url,
            inLanguage: "pt-BR",
            publisher: { "@id": `${url}/#org` },
          },
          {
            "@type": "Organization",
            "@id": `${url}/#org`,
            name: "Padrinho",
            url,
            logo: `${url}/icon.svg`,
            description: "Site gratuito para encontrar ONGs de proteção animal.",
            areaServed: "Região Metropolitana de Campinas",
          },
        ]}
      />
      <Suspense fallback={<DirectoryView {...props} params={{}} />}>
        <Directory {...props} />
      </Suspense>
      <p className="mt-8 border-t pt-6">
        O Padrinho é um site gratuito que reúne {region.ongs.length} ONGs de animais em{" "}
        {region.covered.length} cidades da{" "}
        <Link href={regionPath} className="link link--accent">
          Região Metropolitana de Campinas
        </Link>
        . <span className="text-muted text-sm">Lista de {listDate()}.</span>
      </p>
      <section className="mt-8 border-t pt-8">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="typography--h4">Blog do Padrinho</h2>
          <Link href="/blog" className="link link--accent">
            Ver todos
          </Link>
        </div>
        <PostGrid posts={posts.slice(0, 3)} />
      </section>
    </>
  );
}
