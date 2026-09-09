/**
 * Content for the /uses page.
 * Only include tools that are actually in use. Remove anything
 * that stops being accurate rather than leaving it stale.
 */

export type UsesGroup = {
  title: string;
  items: { name: string; note?: string }[];
};

export const usesGroups: UsesGroup[] = [
  {
    title: "Editor",
    items: [
      { name: "VS Code", note: "Primary editor for almost everything" },
      { name: "Neovim", note: "For quick edits over SSH" },
    ],
  },
  {
    title: "Terminal & shell",
    items: [
      { name: "iTerm2" },
      { name: "Zsh" },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Go" },
    ],
  },
  {
    title: "Frameworks & runtimes",
    items: [
      { name: "Node.js" },
      { name: "Next.js" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL" },
      { name: "Redis", note: "Caching and queues" },
    ],
  },
  {
    title: "Dev tools",
    items: [
      { name: "Docker" },
      { name: "Git" },
      { name: "GitHub CLI" },
      { name: "Postman" },
    ],
  },
];
