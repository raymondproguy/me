export type ProjectCategory = "Open Source" | "Web Applications" | "Other";

export type ProjectStatus = "Active" | "Maintained" | "Experimental" | "Paused" | "Archived";

export type ProjectFrontmatter = {
  name: string;
  slug: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  role: string;
  github: string | null;
  live: string | null;
  docs: string | null;
  featured: boolean;
  /** Optional. Path under /public, e.g. "/images/projects/typebook.png". Nothing renders when null. */
  screenshot: string | null;
  /** Lower numbers come first. */
  order: number;
  published: boolean;
};

export type Project = ProjectFrontmatter & {
  content: string;
};

export type NoteCategory = "Overview" | "Engine" | "API" | "CLI" | "SDK" | "Design";

export type NoteFrontmatter = {
  title: string;
  slug: string;
  category: NoteCategory;
  excerpt: string;
  /** Lower numbers come first. */
  order: number;
  published: boolean;
};

export type Note = NoteFrontmatter & {
  content: string;
  readingTime: string;
};
