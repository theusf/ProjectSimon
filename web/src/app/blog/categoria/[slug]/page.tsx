import type { Metadata } from "next";
import { BlogNav } from "@/components/BlogNav";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { PostGrid } from "@/components/PostCard";
import { activeCategories, type Category, categories, categoryPath, posts } from "@/posts";

export const dynamicParams = false;

export const generateStaticParams = () => activeCategories.map((slug) => ({ slug }));

type Props = PageProps<"/blog/categoria/[slug]">;

// Só chegam aqui as categorias de generateStaticParams.
async function load(params: Props["params"]) {
  const category = (await params).slug as Category;
  return { category, ...categories[category] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, title, description } = await load(params);
  return {
    title: `${title}: artigos do blog`,
    description,
    alternates: { canonical: categoryPath(category) },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category, title, description } = await load(params);
  return (
    <div className="flex flex-col gap-8 py-4">
      <JsonLd
        graph={(url) => [
          breadcrumb(url, [
            ["Blog", "/blog"],
            [title, categoryPath(category)],
          ]),
        ]}
      />
      <header className="flex flex-col gap-4">
        <h1 className="typography--h3">{title}</h1>
        <p>{description}</p>
        <BlogNav current={category} />
      </header>
      <PostGrid posts={posts.filter((post) => post.category === category)} />
    </div>
  );
}
