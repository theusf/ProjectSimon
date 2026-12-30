import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { TextPage } from "@/components/TextPage";
import { longDate, posts } from "@/posts";

export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

async function load(params: PageProps<"/blog/[slug]">["params"]) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug, title, description, image } = await load(params);
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", url: "./", images: image.src },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug, title, description, image, updated, Body } = await load(params);
  return (
    <>
      <JsonLd
        graph={(url) => [
          breadcrumb(url, [
            ["Blog", "/blog"],
            [title, `/blog/${slug}`],
          ]),
          {
            "@type": "Article",
            headline: title,
            description,
            image: `${url}${image.src}`,
            dateModified: updated,
            inLanguage: "pt-BR",
            author: { "@id": `${url}/#org` },
            publisher: { "@type": "Organization", "@id": `${url}/#org`, name: "Padrinho", url },
          },
        ]}
      />
      <TextPage title={title} updated={longDate(updated)}>
        {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
        <img
          src={image.src}
          alt={image.alt}
          width={1344}
          height={740}
          className="h-auto w-full rounded-xl"
        />
        <Body />
      </TextPage>
    </>
  );
}
