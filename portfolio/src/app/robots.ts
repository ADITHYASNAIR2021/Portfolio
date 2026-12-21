import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/story";

// Wildcard covers search, image, AI and user-initiated crawlers alike.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: siteUrl + "/sitemap.xml" };
}
