import type { MetadataRoute } from "next";
import { practiceAreas } from "@/lib/content";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/practice-areas", "/news", "/contact", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...practiceAreas.map((p) => ({ url: `${site.url}/practice-areas/${p.slug}`, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${site.url}/news/${p.slug}`, lastModified: p.date, priority: 0.5 })),
  ];
}
