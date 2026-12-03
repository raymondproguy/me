import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site.config";
import { getAllProjects, getAllNotes } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/projects", "/crydensync", "/notes"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes = getAllProjects().map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  const noteRoutes = getAllNotes().map((n) => ({
    url: `${base}/notes/${n.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
