import type { Metadata } from "next";
import { BlogNav } from "@/components/BlogNav";
import { breadcrumb, JsonLd } from "@/components/JsonLd";
import { PostCard, PostGrid } from "@/components/PostCard";
import { posts } from "@/posts";

export const metadata: Metadata = {
  title: "Blog: adoção e ajuda a animais em Campinas",
  description: "Guias curtos para adotar, cuidar e ajudar animais em Campinas e região.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const [first, ...others] = posts;
  return (
    <div className="flex flex-col gap-8 py-4">
      <JsonLd graph={(url) => [breadcrumb(url, [["Blog", "/blog"]])]} />
      <header className="flex flex-col gap-4">
        <h1 className="typography--h3">Blog do Padrinho</h1>
        <BlogNav />
      </header>
      <PostCard post={first} featured />
      <section className="border-t pt-8">
        <h2 className="typography--h5 mb-4">Mais artigos</h2>
        <PostGrid posts={others} />
      </section>
    </div>
  );
}
