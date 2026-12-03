import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Project, ProjectFrontmatter, Note, NoteFrontmatter } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readCollection<T extends Record<string, unknown>>(
  collection: "projects" | "notes"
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

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

/* ---------------------------- Projects ---------------------------- */

const projectDefaults: Omit<ProjectFrontmatter, "name" | "slug" | "description"> = {
  category: "Other",
  status: "Active",
  technologies: [],
  role: "Creator",
  github: null,
  live: null,
  docs: null,
  featured: false,
  screenshot: null,
  order: 100,
  published: true,
};

export function getAllProjects(): Project[] {
  const items = readCollection<ProjectFrontmatter>("projects").map(({ frontmatter, content, slug }) => ({
    ...projectDefaults,
    ...frontmatter,
    slug,
    content,
  }));
  return items.filter((p) => p.published).sort(byOrder);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

/* ------------------------------ Notes ------------------------------ */

const noteDefaults: Omit<NoteFrontmatter, "title" | "slug" | "excerpt" | "category"> = {
  order: 100,
  published: true,
};

export function getAllNotes(): Note[] {
  const items = readCollection<NoteFrontmatter>("notes").map(({ frontmatter, content, slug }) => ({
    ...noteDefaults,
    ...frontmatter,
    slug,
    content,
    readingTime: readingTime(content).text,
  }));
  return items.filter((n) => n.published).sort(byOrder);
}

export function getNoteBySlug(slug: string): Note | undefined {
  return getAllNotes().find((n) => n.slug === slug);
}

export function getAdjacentNotes(slug: string): { prev: Note | null; next: Note | null } {
  const all = getAllNotes();
  const index = all.findIndex((n) => n.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? all[index - 1] : null,
    next: index < all.length - 1 ? all[index + 1] : null,
  };
}
