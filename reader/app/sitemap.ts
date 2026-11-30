import type { MetadataRoute } from "next";
import { chapterHref, SERIES, seriesHref } from "@/lib/series";
import { SITE_URL } from "@/lib/site";

// Pages only: the generated page art under /art is reached from the reader, not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...SERIES.map((series) => ({ url: `${SITE_URL}${seriesHref(series)}`, priority: 0.8 })),
    ...SERIES.flatMap((series) =>
      series.chapters.map((chapter) => ({
        url: `${SITE_URL}${chapterHref(series, chapter.number)}`,
        priority: 0.6,
      })),
    ),
  ];
}
