import { Suspense } from "react";
import { Directory, DirectoryView } from "@/components/Directory";
import { JsonLd } from "@/components/JsonLd";
import { listOngs } from "@/lib/ongs";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const props = {
    ongs: await listOngs(),
    locate: true, // a busca perto da pessoa começa ao abrir o site
    title: "Encontre e ajude uma ONG perto de você",
  };
  return (
    <>
      <JsonLd
        graph={(url) => [
          {
            "@type": "WebSite",
            "@id": `${url}/#site`,
            name: "Padrinho",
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
    </>
  );
}
