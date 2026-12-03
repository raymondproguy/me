# Raymond Nicholas — Personal Site

The portfolio of Raymond Nicholas, backend developer and founder of CrydenSync — a
single Next.js application, one repository, one deployment.

## Stack

- **Next.js 16** (App Router, static generation by default)
- **TypeScript**
- **Tailwind CSS v4**
- **MDX / Markdown** content, parsed at build time with `gray-matter` +
  `next-mdx-remote`
- No database. No CMS. Content lives in the repo as files.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build + type check
npm run start   # run the production build
npm run lint    # eslint
```

## Where everything lives

```
app/                     Routes (App Router)
components/              UI components, grouped by area
content/
  projects/*.mdx         One file per project (the CrydenSync pieces, plus others)
  notes/*.md             CrydenSync notes: short, plain reference notes
data/
  site.config.ts         Name, links, contact, intro, status line
  crydensync.ts          Ecosystem components and the three principles
  demos.ts               Terminal demos for the CSAG API and the CSAX CLI
lib/
  content.ts             Reads and parses everything under content/
  profile.ts             Finds the profile photo, if one has been added
public/images/profile/   Your profile photo (the only image on the site)
```

## Source of truth

The CrydenSync content is written from https://github.com/crydensync (the
READMEs and the docs site). If a note and the code disagree, the code wins.
Terminal demos only show commands from those READMEs, plus output where the
docs show real output. Nothing is invented.

## Adding a project

Create `content/projects/your-slug.mdx`:

```md
---
name: "Project Name"
slug: "your-slug"
description: "One sentence."
category: "Open Source"       # Open Source | Web Applications | Other
status: "Active"              # Active | Maintained | Experimental | Paused | Archived
technologies: ["Go"]
role: "Creator"
github: "https://github.com/you/project"   # or null
live: null
docs: null
featured: false
screenshot: null              # optional, see below
order: 10                     # lower comes first
published: true
---

Plain markdown here.
```

It appears on `/projects` and gets its own page automatically.

## Adding a note

Create `content/notes/your-slug.md` with `title`, `slug`, `category`
(`Overview | Engine | API | CLI | SDK | Design`), `excerpt`, `order` and
`published`. In note and project bodies, put anything with curly braces or angle
brackets inside backticks or a code fence, because the body is parsed as MDX.

## Images

The site uses no stock or generated images and no placeholder boxes.

- **Profile photo:** save it as `public/images/profile/raymond.jpg` (or `.jpeg`,
  `.png`, `.webp`). It shows automatically. Until then you see your initials.
- **Project screenshots (optional):** add a file such as
  `public/images/projects/typebook.png`, then set
  `screenshot: "/images/projects/typebook.png"` in that project's frontmatter.
  With `screenshot: null` nothing is shown.
- **CLI and API:** shown as terminal windows drawn in HTML (`components/ui/Terminal.tsx`),
  edited in `data/demos.ts`.

## Contact and links

Edit `data/site.config.ts`. Set a link to `null` to hide it.

## SEO

- Per-page metadata (`title`, `description`, Open Graph, Twitter cards) is set
  in each route's `generateMetadata`.
- Dynamic Open Graph images (text cards for link previews) are generated per
  project and per note via `lib/og.tsx`.
- `app/sitemap.ts` and `app/robots.ts` are generated from the same content
  functions used to render pages, so they stay in sync automatically.
- `/notes/rss.xml` is an RSS feed of the notes.

## Deployment

This is a standard Next.js app — deploy it anywhere that runs
`npm run build` followed by `npm run start` (Vercel, a Node host, a
container, etc.). There is no database and no external service required for
the site to function; GitHub-derived stats were intentionally left out
rather than faked.
