import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/portfolio";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_CONFIG.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${SITE_CONFIG.siteUrl}${SITE_CONFIG.seoImage}`],
    },
  ];
}

