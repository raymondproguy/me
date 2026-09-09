# Raymond Nicholas — Personal Site

The personal website, workshop, and CrydenSync Journal of Raymond Nicholas — a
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
components/               UI components, grouped by area
content/
  projects/*.mdx          Workshop case studies
  posts/*.md              CrydenSync Journal (social-style updates)
  writing/*.mdx           Long-form articles
data/
  site.config.ts          Name, identity, social links, contact — single source of truth
  now.ts                  Content for /now
  uses.ts                 Content for /uses
  journey.ts              "The Journey" entries on the homepage
  crydensync.ts            CrydenSync ecosystem components (engine, CLI, API, docs...)
lib/
  content.ts              Reads and parses everything under content/
  types.ts                Shared content types
public/images/
  profile/  cover/  projects/  posts/  og/
```

## Adding a project

Create a new file in `content/projects/your-slug.mdx`:

```md
---
name: "Project Name"
slug: "your-slug"
description: "One sentence."
category: "Developer Tools"   # Open Source | Developer Tools | APIs | Web Applications | Experiments | Other
status: "Active"              # Active | Maintained | Experimental | Paused | Archived
technologies: ["TypeScript"]
role: "Creator"
github: "https://github.com/you/project"   # or null
live: null
docs: null
date: "2026-01-01"
featured: false
logo: null
screenshot: null
published: true
---

## Why it exists
...

## Lessons learned
...
```

It will automatically appear on `/projects` and get its own page at
`/projects/your-slug`. Nothing in `components/` or `app/` needs to change.

## Adding a CrydenSync Journal post

Create `content/posts/your-slug.md`:

```md
---
title: "Post title"
slug: "your-slug"
date: "2026-01-01"
author: "Raymond Nicholas"
tags: ["crydensync"]
image: null
excerpt: "One sentence shown in the feed."
published: true
featured: false
project: "CrydenSync"
---

Post content, markdown and code blocks both work.
```

It appears on `/posts` and at `/posts/your-slug` automatically.

## Adding a writing article

Same pattern in `content/writing/your-slug.mdx`, with `category` set to one of:
`CrydenSync`, `Development`, `Lessons`, `Projects`, `Open Source`, `Notes`,
`Experiments`.

## Replacing placeholder images

Nothing in this project uses stock photography or generated images. Every
image slot renders an intentional placeholder until a real file is added.

1. Add the image file to the matching folder, e.g. `public/images/profile/raymond.jpg`
2. Point the relevant config or frontmatter field at it:
   - Profile / cover photo → `data/site.config.ts` → `images.profile` / `images.cover`
   - Project screenshot / logo → that project's frontmatter (`screenshot`, `logo`)
   - Journal post image → that post's frontmatter (`image`)

Leave a field as `null` to keep showing the placeholder.

## Editing identity, social links, and contact info

Everything lives in `data/site.config.ts`. Any value that still reads
`CONFIGURE_...` is a placeholder — replace it with the real URL, or set it to
`null` to hide that link entirely rather than publish a fake one.

## Editing "Now" and "Uses"

`data/now.ts` and `data/uses.ts` are plain data files. Edit them directly;
nothing else needs to change.

## SEO

- Per-page metadata (`title`, `description`, Open Graph, Twitter cards) is set
  in each route's `generateMetadata`.
- Dynamic Open Graph images are generated per project, per journal post, and
  per writing article via `lib/og.tsx`.
- `app/sitemap.ts` and `app/robots.ts` are generated from the same content
  functions used to render pages, so they stay in sync automatically.
- `/writing/rss.xml` is a real RSS feed of published writing.

## Deployment

This is a standard Next.js app — deploy it anywhere that runs
`npm run build` followed by `npm run start` (Vercel, a Node host, a
container, etc.). There is no database and no external service required for
the site to function; GitHub-derived stats were intentionally left out
rather than faked.
