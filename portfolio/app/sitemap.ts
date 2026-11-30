import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { WORKS } from "@/lib/works";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/works`, priority: 0.8 },
    ...WORKS.map((work) => ({ url: `${SITE_URL}/works/${work.slug}`, priority: 0.7 })),
    { url: `${SITE_URL}/blog`, priority: 0.8 },
    ...POSTS.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, priority: 0.6 })),
    { url: `${SITE_URL}/contact`, priority: 0.5 },
  ];
}
