import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CityGuide } from "@/components/CityGuide";
import { Directory, DirectoryView } from "@/components/Directory";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { listCities, listNearbyCities, listOngs } from "@/lib/ongs";
import { shorten, slugify } from "@/lib/text";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listCities()).map((city) => ({ cidade: city.slug }));
}

async function load(params: PageProps<"/[cidade]">["params"]) {
  const { cidade } = await params;
  const ongs = (await listOngs()).filter((ong) => slugify(ong.city) === cidade);
  if (ongs.length === 0) notFound();
  const { city } = ongs[0];
  const count = ongs.length === 1 ? "1 ONG" : `${ongs.length} ONGs`;
  return {
    cidade,
    city,
    ongs,
    title: `ONGs de animais em ${city}`,
    intro: `${count} de proteção animal em ${city}, com endereço, site e redes sociais.`,
  };
}

export async function generateMetadata({ params }: PageProps<"/[cidade]">): Promise<Metadata> {
  const { cidade, city, ongs, title } = await load(params);
  const adoption = ongs.some((ong) => ong.helpWays.includes("adopt"));
  const names = ongs.map((ong) => ong.name).join(", ");
  return {
    title: adoption ? `${title}: adoção e ajuda` : title,
    description: shorten(
      `ONGs de proteção animal em ${city}, com endereço, contatos e como ajudar: ${names}.`,
    ),
    alternates: { canonical: `/${cidade}` },
  };
}

export default async function CityPage({ params }: PageProps<"/[cidade]">) {
  const { cidade, city, ongs, title, intro } = await load(params);
  const props = { ongs, title, intro };
  return (
    <>
      <JsonLd
        graph={(url) => [
          breadcrumb(url, [[title, `/${cidade}`]]),
          {
            "@type": "ItemList",
            name: title,
            numberOfItems: ongs.length,
            itemListElement: ongs.map((ong, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: ong.name,
              url: `${url}/ongs/${ong.slug}`,
            })),
          },
        ]}
      />
      <Suspense fallback={<DirectoryView {...props} params={{}} />}>
        <Directory {...props} />
      </Suspense>
      <CityGuide city={city} ongs={ongs} nearby={await listNearbyCities(cidade)} />
    </>
  );
}
