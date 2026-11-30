import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The landing page only: the auth screens and the (fake) dashboard are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, priority: 1 }];
}
