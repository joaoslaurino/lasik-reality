import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** /robots.txt — allow everything and point crawlers to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
