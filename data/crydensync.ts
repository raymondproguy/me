/**
 * The CrydenSync ecosystem. Source of truth: https://github.com/crydensync
 * Set `url` to null for anything not public; the UI shows "Not public yet".
 */

export type CrydenSyncComponent = {
  name: string;
  slug: string | null;
  kind: "Engine" | "HTTP API" | "SDK" | "CLI" | "Admin UI" | "Demo app" | "Docs";
  description: string;
  status: "Active" | "Maintained" | "Experimental" | "Planned";
  url: string | null;
};

const org = "https://github.com/crydensync";

export const crydenSyncComponents: CrydenSyncComponent[] = [
  {
    kind: "Engine",
    name: "Cryden",
    slug: "cryden",
    description:
      "The Go authentication engine. Signup, login, sessions, token rotation, lockout, two-factor and OAuth, as a library you import.",
    status: "Active",
    url: `${org}/cryden`,
  },
  {
    kind: "HTTP API",
    name: "CSAG",
    slug: "csag",
    description:
      "A self-hosted HTTP layer over the engine, so apps written in any language get the same auth over plain REST.",
    status: "Active",
    url: `${org}/csag`,
  },
  {
    kind: "SDK",
    name: "JavaScript/TypeScript SDK",
    slug: "sdk-js",
    description: "A dependency-free client for the HTTP API with silent token refresh and typed errors.",
    status: "Active",
    url: `${org}/sdk-js`,
  },
  {
    kind: "SDK",
    name: "Python SDK",
    slug: "sdk-python",
    description:
      "A Python client for the HTTP API, the counterpart of the JavaScript/TypeScript SDK. In progress: clone it and run it locally.",
    status: "Experimental",
    url: null,
  },
  {
    kind: "CLI",
    name: "CSAX",
    slug: "csax",
    description:
      "The admin command line: look up users, manage sessions, read audit logs, run migrations and check health.",
    status: "Active",
    url: `${org}/csax`,
  },
  {
    kind: "Admin UI",
    name: "CSAX+",
    slug: "csax-plus",
    description:
      "A graphical counterpart to CSAX for teams that prefer a dashboard to a terminal. In progress: clone it and run it locally.",
    status: "Experimental",
    url: null,
  },
  {
    kind: "Demo app",
    name: "Typebook",
    slug: "typebook",
    description: "A full-stack notes app that exercises every auth feature end to end in a real deployment.",
    status: "Active",
    url: `${org}/typebook`,
  },
  {
    kind: "Docs",
    name: "Documentation",
    slug: "docs",
    description: "Guides, API references, design decisions and a roadmap that separates shipped from planned.",
    status: "Active",
    url: "https://crydensync-docs.vercel.app",
  },
];

export const principles = [
  {
    title: "Own your users",
    body: "Users and their identity data stay in your own database. Nothing is copied to someone else's server.",
  },
  {
    title: "No hidden communication",
    body: "No telemetry and no undisclosed reporting. Logs and audit events go only where you send them.",
  },
  {
    title: "Humans stay in control",
    body: "AI features can explain and recommend, but they only read. Any sensitive action needs a person to approve it.",
  },
] as const;
