import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = site.site;
  return [
    ...["", "/iletisim", "/kvkk"].map((p) => ({ url: `${b}${p}` })),
    ...areas.map((a) => ({ url: `${b}/calisma-alanlari/${a.slug}` })),
    ...articles.map((a) => ({ url: `${b}/icgoruler/${a.slug}`, lastModified: a.date })),
  ];
}
