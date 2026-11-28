/**
 * Public URL of the site, used for the sitemap, robots.txt and absolute metadata URLs.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://lasikreality.com) in the hosting environment before launch.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteName = "LASIK Reality";
