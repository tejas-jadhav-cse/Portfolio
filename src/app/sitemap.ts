import type { MetadataRoute } from "next";
import { site } from "@/content";
import { siteUrl } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/works", "/contact", ...site.projects.map((p) => `/works/${p.slug}`)];
  return pages.map((page) => ({ url: `${siteUrl}${page}` }));
}
