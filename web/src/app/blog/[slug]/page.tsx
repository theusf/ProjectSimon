import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { PostGrid } from "@/components/PostCard";
import { ShareButton } from "@/components/ShareButton";
import { textClass } from "@/components/TextPage";
import { categories, categoryPath, longDate, postPath, posts, relatedPosts } from "@/posts";

export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

type Props = PageProps<"/blog/[slug]">;

async function load(params: Props["params"]) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load(params);
  const { title, description, image, published, updated } = post;
  return {
    title,
    description,
    alternates: { canonical: postPath(post) },
    openGraph: {
      type: "article",
      url: "./",
      siteName: "Padrinho",
      locale: "pt_BR",
      images: { url: image.src, width: 1344, height: 740, alt: image.alt },
      publishedTime: published,
      modifiedTime: updated,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await load(params);
  const { title, description, category, image, minutes, published, updated, Body } = post;
  const path = postPath(post);
  const trail: [string, string][] = [
    ["Blog", "/blog"],
    [categories[category].title, categoryPath(category)],
  ];
  return (
    <>
      <JsonLd
        graph={(url) => {
          const org = { "@type": "Organization", "@id": `${url}/#org`, name: "Padrinho", url };
          return [
            breadcrumb(url, [...trail, [title, path]]),
            {
              "@type": "BlogPosting",
              headline: title,
              description,
              image: `${url}${image.src}`,
              datePublished: published,
              dateModified: updated,
              inLanguage: "pt-BR",
              mainEntityOfPage: `${url}${path}`,
              author: org,
              publisher: org,
            },
          ];
        }}
      />
      <article className={textClass}>
        <Breadcrumb trail={trail} />
        <h1 className="typography--h3 text-balance">{title}</h1>
        <div className="flex items-center justify-between gap-4 text-muted text-sm">
          <p>
            {longDate(published)} · {minutes} min de leitura
          </p>
          <ShareButton title={title} path={path} />
        </div>
        {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
        <img
          src={image.src}
          alt={image.alt}
          width={1344}
          height={740}
          className="h-auto w-full rounded-xl"
        />
        <Body />
        <p className="text-muted text-sm">Informações conferidas em {longDate(updated)}.</p>
      </article>
      <section className="mt-8 border-t pt-8">
        <h2 className="typography--h5 mb-4">Mais no blog</h2>
        <PostGrid posts={relatedPosts(post)} />
      </section>
    </>
  );
}
