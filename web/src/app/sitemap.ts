import type { MetadataRoute } from "next";
import { listCities, listOngs } from "@/lib/ongs";
import { pages } from "@/lib/pages";
import { siteUrl } from "@/lib/site";
import { posts } from "@/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const cities = (await listCities()).map((city) => `/${city.slug}`);
  const ongs = (await listOngs()).map((ong) => `/ongs/${ong.slug}`);
  const articles = posts.map((post) => `/blog/${post.slug}`);
  return ["", ...cities, ...ongs, ...pages.map((page) => page.path), ...articles].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
