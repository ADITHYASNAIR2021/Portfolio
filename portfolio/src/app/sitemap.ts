import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { profile, projects, resumeUpdated, siteUrl, updated } from "@/content/story";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl + "/",
      lastModified: updated,
      images: [siteUrl + profile.image, siteUrl + "/images/adithya-avatar.webp"],
    },
    { url: siteUrl + profile.resume, lastModified: resumeUpdated },
    {
      url: siteUrl + "/creative",
      lastModified: updated,
      images: [siteUrl + "/images/orbit/earth.webp"],
    },
    ...projects.map((p) => ({
      url: siteUrl + "/work/" + p.slug,
      lastModified: updated,
      images: [siteUrl + "/images/" + p.slug + ".webp", ...(p.preview ? [siteUrl + p.preview] : [])],
    })),
    { url: siteUrl + "/blog", lastModified: updated },
    ...posts.map((p) => ({
      url: siteUrl + "/blog/" + p.slug,
      lastModified: p.modified,
      images: [siteUrl + p.image],
    })),
  ];
}
