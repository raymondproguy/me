import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type {
  Project,
  ProjectFrontmatter,
  Post,
  PostFrontmatter,
  WritingArticle,
  WritingFrontmatter,
} from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readCollection<T extends Record<string, unknown>>(
  collection: "projects" | "posts" | "writing"
): { frontmatter: T; content: string; slug: string }[] {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  return files.map((filename) => {
    const raw = fs.readFileSync(path.join(dir, filename), "utf8");
    const { data, content } = matter(raw);
    const fallbackSlug = filename.replace(/\.mdx?$/, "");
    return {
      frontmatter: { slug: fallbackSlug, ...data } as unknown as T,
      content,
      slug: (data.slug as string) || fallbackSlug,
    };
  });
}

function byDateDesc<T extends { date: string | null }>(a: T, b: T) {
  const aTime = a.date ? new Date(a.date).getTime() : 0;
  const bTime = b.date ? new Date(b.date).getTime() : 0;
  return bTime - aTime;
}

/* ---------------------------- Projects ---------------------------- */

const projectDefaults: Omit<ProjectFrontmatter, "name" | "slug" | "description"> = {
  category: "Other",
  status: "Active",
  technologies: [],
  role: "Creator",
  github: null,
  live: null,
  docs: null,
  date: null,
  featured: false,
  logo: null,
  screenshot: null,
  published: true,
};

export function getAllProjects(): Project[] {
  const items = readCollection<ProjectFrontmatter>("projects").map(({ frontmatter, content, slug }) => ({
    ...projectDefaults,
    ...frontmatter,
    slug,
    content,
  }));
  return items.filter((p) => p.published).sort(byDateDesc);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectsByCategory(category: string): Project[] {
  return getAllProjects().filter((p) => p.category === category);
}

/* ------------------------------ Posts ------------------------------ */

const postDefaults: Omit<PostFrontmatter, "title" | "slug" | "date" | "excerpt"> = {
  author: "Raymond Nicholas",
  tags: [],
  image: null,
  published: true,
  featured: false,
  project: "CrydenSync",
};

export function getAllPosts(): Post[] {
  const items = readCollection<PostFrontmatter>("posts").map(({ frontmatter, content, slug }) => ({
    ...postDefaults,
    ...frontmatter,
    slug,
    content,
  }));
  return items.filter((p) => p.published).sort(byDateDesc);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index < all.length - 1 ? all[index + 1] : null,
    next: index > 0 ? all[index - 1] : null,
  };
}

export function getRelatedPosts(slug: string, limit = 3): Post[] {
  const all = getAllPosts();
  const current = all.find((p) => p.slug === slug);
  if (!current) return [];
  return all
    .filter((p) => p.slug !== slug)
    .filter((p) => p.tags.some((t) => current.tags.includes(t)))
    .slice(0, limit);
}

/* ----------------------------- Writing ----------------------------- */

const writingDefaults: Omit<WritingFrontmatter, "title" | "slug" | "date" | "excerpt" | "category"> = {
  tags: [],
  featured: false,
  published: true,
};

export function getAllWriting(): WritingArticle[] {
  const items = readCollection<WritingFrontmatter>("writing").map(({ frontmatter, content, slug }) => ({
    ...writingDefaults,
    ...frontmatter,
    slug,
    content,
    readingTime: readingTime(content).text,
  }));
  return items.filter((a) => a.published).sort(byDateDesc);
}

export function getWritingBySlug(slug: string): WritingArticle | undefined {
  return getAllWriting().find((a) => a.slug === slug);
}

export function getFeaturedWriting(): WritingArticle[] {
  return getAllWriting().filter((a) => a.featured);
}

export function getRelatedWriting(slug: string, limit = 3): WritingArticle[] {
  const all = getAllWriting();
  const current = all.find((a) => a.slug === slug);
  if (!current) return [];
  return all
    .filter((a) => a.slug !== slug)
    .filter((a) => a.category === current.category || a.tags.some((t) => current.tags.includes(t)))
    .slice(0, limit);
}

export function getAllWritingTags(): string[] {
  const all = getAllWriting();
  return Array.from(new Set(all.flatMap((a) => a.tags))).sort();
}
