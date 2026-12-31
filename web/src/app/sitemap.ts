import type { MetadataRoute } from "next";
import { listCities, listOngs } from "@/lib/ongs";
import { pages } from "@/lib/pages";
import { regionPath } from "@/lib/region";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const cities = (await listCities()).map((city) => `/${city.slug}`);
  const ongs = (await listOngs()).map((ong) => `/ongs/${ong.slug}`);
  return ["", regionPath, ...cities, ...ongs, ...pages.map((page) => page.path)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
