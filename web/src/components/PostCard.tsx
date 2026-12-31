import Link from "next/link";
import { categories, longDate, type Post, postPath } from "@/posts";

// `featured` é o destaque no topo do blog: foto grande ao lado do texto no computador.
export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link
      href={postPath(post)}
      className={`group flex h-full flex-col overflow-hidden rounded-xl border hover:border-accent ${featured ? "md:flex-row" : ""}`}
    >
      {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
      <img
        src={post.image.src}
        alt=""
        width={1344}
        height={740}
        loading={featured ? undefined : "lazy"}
        className={`aspect-[1344/740] w-full object-cover ${featured ? "md:w-3/5" : ""}`}
      />
      <span className={`flex flex-col gap-1.5 p-4 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <span className="font-semibold text-accent-strong text-sm">
          {categories[post.category].title}
        </span>
        <b
          className={`font-semibold group-hover:underline ${featured ? "text-xl md:text-3xl" : "text-lg"}`}
        >
          {post.title}
        </b>
        <span className={featured ? "" : "text-sm"}>{post.description}</span>
        <span className="text-muted text-sm">
          {longDate(post.published)} · {post.minutes} min de leitura
        </span>
      </span>
    </Link>
  );
}

export function PostGrid({ posts }: { posts: Post[] }) {
  const columns = posts.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${columns}`}>
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  );
}
