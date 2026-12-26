import type { MetadataRoute } from "next";
import { site } from "@/content";
import { siteUrl } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, images: string[] = []) => ({ url: `${siteUrl}${path}`, images: images.map((src) => `${siteUrl}${src}`) });
  return [
    page("", [site.photo]),
    page("/about", [site.photo]),
    page("/works"),
    page("/contact"),
    ...site.projects.map((p) => page(`/works/${p.slug}`, [p.image, ...p.gallery.map((shot) => shot.src)])),
  ];
}
