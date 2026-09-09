import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site.config";
import { getAllProjects, getAllPosts, getAllWriting } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/projects", "/writing", "/posts", "/crydensync", "/now", "/uses"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes = getAllProjects().map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: p.date ?? new Date(),
  }));

  const postRoutes = getAllPosts().map((p) => ({
    url: `${base}/posts/${p.slug}`,
    lastModified: p.date,
  }));

  const writingRoutes = getAllWriting().map((a) => ({
    url: `${base}/writing/${a.slug}`,
    lastModified: a.date,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes, ...writingRoutes];
}
