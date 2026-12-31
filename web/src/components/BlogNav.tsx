import Link from "next/link";
import { activeCategories, type Category, categories, categoryPath } from "@/posts";

export function BlogNav({ current }: { current?: Category }) {
  const items = [
    { path: "/blog", title: "Todos", active: !current },
    ...activeCategories.map((category) => ({
      path: categoryPath(category),
      title: categories[category].title,
      active: category === current,
    })),
  ];
  return (
    <nav aria-label="Categorias do blog" className="flex flex-wrap gap-2">
      {items.map(({ path, title, active }) => (
        <Link
          key={path}
          href={path}
          aria-current={active ? "page" : undefined}
          className="rounded-xl border px-4 py-2 font-semibold text-sm hover:bg-neutral-100 aria-[current]:border-accent aria-[current]:bg-accent-soft"
        >
          {title}
        </Link>
      ))}
    </nav>
  );
}
