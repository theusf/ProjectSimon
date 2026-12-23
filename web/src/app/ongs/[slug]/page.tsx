import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OngDetail } from "@/components/OngDetail";
import { WithAds } from "@/components/WithAds";
import { listOngs } from "@/lib/ongs";
import { slugify } from "@/lib/text";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listOngs()).map(({ slug }) => ({ slug }));
}

async function load(params: PageProps<"/ongs/[slug]">["params"]) {
  const { slug } = await params;
  return (await listOngs()).find((ong) => ong.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/ongs/[slug]">): Promise<Metadata> {
  const ong = await load(params);
  const title = `${ong.name}: ONG de animais em ${ong.city}`;
  return {
    title,
    description:
      ong.description?.slice(0, 160) ?? `Endereço e contatos de ${ong.name}, em ${ong.city}.`,
    alternates: { canonical: `/ongs/${ong.slug}` },
  };
}

export default async function OngPage({ params }: PageProps<"/ongs/[slug]">) {
  const ong = await load(params);
  return (
    <>
      <Link href={`/${slugify(ong.city)}`} className="mb-3 inline-block underline">
        ONGs em {ong.city}
      </Link>
      <WithAds>
        <OngDetail ong={ong} heading="h1" />
      </WithAds>
    </>
  );
}
