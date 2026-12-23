import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Directory, DirectoryView } from "@/components/Directory";
import { listCities, listOngs } from "@/lib/ongs";
import { slugify } from "@/lib/text";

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
    ongs,
    title: `ONGs de animais em ${city}`,
    intro: `${count} de proteção animal em ${city}, com endereço, site e redes sociais.`,
  };
}

export async function generateMetadata({ params }: PageProps<"/[cidade]">): Promise<Metadata> {
  const { cidade, title, intro } = await load(params);
  return { title, description: intro, alternates: { canonical: `/${cidade}` } };
}

export default async function CityPage({ params }: PageProps<"/[cidade]">) {
  const { ongs, title, intro } = await load(params);
  const props = { ongs, title, intro };
  return (
    <Suspense fallback={<DirectoryView {...props} params={{}} />}>
      <Directory {...props} />
    </Suspense>
  );
}
