import type { MetadataRoute } from "next";
import { listCities, listOngs } from "@/lib/ongs";
import { pages } from "@/lib/pages";
import { regionPath } from "@/lib/region";
import { siteUrl } from "@/lib/site";
import { activeCategories, categoryPath, postPath, posts } from "@/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const cities = (await listCities()).map((city) => `/${city.slug}`);
  const ongs = (await listOngs()).map((ong) => `/ongs/${ong.slug}`);
  const paths = ["", regionPath, ...cities, ...ongs, ...pages.map((page) => page.path)];
  return [
    ...[...paths, ...activeCategories.map(categoryPath)].map((path) => ({
      url: `${siteUrl}${path}`,
    })),
    ...posts.map((post) => ({ url: `${siteUrl}${postPath(post)}`, lastModified: post.updated })),
  ];
}
