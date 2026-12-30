import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guias curtos para adotar, cuidar e ajudar animais em Campinas e região.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <div className="py-4">
      <h1 className="typography--h3 mb-6">Blog</h1>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(({ slug, title, description, image }) => (
          <li key={slug}>
            <Link href={`/blog/${slug}`} className="group flex flex-col gap-2">
              {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
              <img
                src={image.src}
                alt=""
                width={1344}
                height={740}
                className="h-auto w-full rounded-xl"
              />
              <h2 className="mt-1 font-semibold text-lg group-hover:underline">{title}</h2>
              <p className="text-muted text-sm">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
