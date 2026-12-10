import type { MetadataRoute } from "next";
import { blogPosts } from "./blog/blogData";
import { absoluteSiteUrl } from "@/lib/seo";

const indexablePaths = [
  "/",
  "/disney",
  "/rates",
  "/faq",
  "/contact-us",
  "/reservation",
  "/blog",
  "/events",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...indexablePaths.map((pathname) => ({
      url: absoluteSiteUrl(pathname),
    })),
    ...blogPosts.map((post) => ({
      url: absoluteSiteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.publishDate),
    })),
  ];
}
