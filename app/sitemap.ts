import type { MetadataRoute } from "next";
import { site, contentUpdated } from "@/lib/content";

/**
 * `lastModified` reads from `contentUpdated` in content.ts rather than
 * `new Date()`. These routes are statically prerendered, so `new Date()` was
 * evaluated at build time and stamped every URL with the deploy date — telling
 * search engines all three pages changed on every deploy, whether they had or
 * not, which devalues the signal exactly when you want it trusted.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: contentUpdated.home,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/services`,
      lastModified: contentUpdated.services,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/about`,
      lastModified: contentUpdated.about,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
