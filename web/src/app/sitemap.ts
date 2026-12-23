import type { MetadataRoute } from "next";
import { listCities, listOngs } from "@/lib/ongs";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const cities = (await listCities()).map((city) => `/${city.slug}`);
  const ongs = (await listOngs()).map((ong) => `/ongs/${ong.slug}`);
  return ["", ...cities, ...ongs].map((path) => ({ url: `${siteUrl}${path}` }));
}
