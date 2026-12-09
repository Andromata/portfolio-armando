import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";

/**
 * Production allows crawling and points to the sitemap. Every other
 * deployment disallows crawling; pages also carry a noindex meta tag
 * (see app/[locale]/layout.tsx), so preview URLs found through links
 * are still not indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
