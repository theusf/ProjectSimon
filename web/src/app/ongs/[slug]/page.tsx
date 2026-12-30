import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { OngDetail } from "@/components/OngDetail";
import { WithAds } from "@/components/WithAds";
import { instagramUrl } from "@/lib/links";
import { listOngs } from "@/lib/ongs";
import { shorten, slugify } from "@/lib/text";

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
    description: shorten(ong.description ?? `Endereço e contatos de ${ong.name}, em ${ong.city}.`),
    alternates: { canonical: `/ongs/${ong.slug}` },
  };
}

export default async function OngPage({ params }: PageProps<"/ongs/[slug]">) {
  const ong = await load(params);
  const peers = (await listOngs()).map(({ slug, name, since }) => ({ slug, name, since }));
  const path = `/ongs/${ong.slug}`;
  const instagram = ong.instagram && instagramUrl(ong.instagram);
  return (
    <>
      <JsonLd
        graph={(url) => [
          breadcrumb(url, [
            [`ONGs de animais em ${ong.city}`, `/${slugify(ong.city)}`],
            [ong.name, path],
          ]),
          {
            "@type": "NGO",
            "@id": `${url}${path}#ong`,
            name: ong.name,
            url: ong.website ?? instagram ?? `${url}${path}`,
            mainEntityOfPage: `${url}${path}`,
            description: ong.description ? shorten(ong.description, 300) : undefined,
            logo: ong.logo ? new URL(ong.logo, url).href : undefined,
            image: ong.photo ? new URL(ong.photo, url).href : undefined,
            foundingDate: ong.since ? String(ong.since) : undefined,
            taxID: ong.cnpj ?? undefined,
            sameAs: [ong.website, instagram].filter(Boolean),
            areaServed: ong.city,
            address: {
              "@type": "PostalAddress",
              streetAddress: [ong.street, ong.district].filter(Boolean).join(", ") || undefined,
              addressLocality: ong.city,
              addressRegion: ong.state,
              addressCountry: "BR",
            },
          },
        ]}
      />
      <Link href={`/${slugify(ong.city)}`} className="link mb-3">
        ONGs em {ong.city}
      </Link>
      <WithAds>
        <OngDetail ong={ong} peers={peers} heading="h1" />
      </WithAds>
    </>
  );
}
