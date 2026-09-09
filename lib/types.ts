export type ProjectCategory =
  | "Featured"
  | "Open Source"
  | "Developer Tools"
  | "APIs"
  | "Web Applications"
  | "Experiments"
  | "Other";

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
  date: string | null;
  featured: boolean;
  logo: string | null;
  screenshot: string | null;
  published: boolean;
};

export type Project = ProjectFrontmatter & {
  content: string;
};

export type PostFrontmatter = {
  title: string;
  slug: string;
  date: string;
  author: string;
  tags: string[];
  image: string | null;
  excerpt: string;
  published: boolean;
  featured: boolean;
  project: string | null;
};

export type Post = PostFrontmatter & {
  content: string;
};

export type WritingCategory =
  | "CrydenSync"
  | "Development"
  | "Lessons"
  | "Projects"
  | "Open Source"
  | "Notes"
  | "Experiments";

export type WritingFrontmatter = {
  title: string;
  slug: string;
  date: string;
  category: WritingCategory;
  tags: string[];
  excerpt: string;
  featured: boolean;
  published: boolean;
};

export type WritingArticle = WritingFrontmatter & {
  content: string;
  readingTime: string;
};
