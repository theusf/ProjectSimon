import type { MetadataRoute } from "next";
import { baits } from "@/lib/bait";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", disallow: ["/painel", "/entrar", "/ongs/nova", ...baits] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
