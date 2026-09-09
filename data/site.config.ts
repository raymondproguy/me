/**
 * Central site configuration.
 *
 * This is the single source of truth for identity, social links, and
 * contact information. Nothing in this file has been fabricated.
 *
 * Any value wrapped as a CONFIGURE_* placeholder means the real value
 * is not yet known. Replace it before deploying. Set a link's `url`
 * to `null` to hide it from the UI entirely instead of publishing a
 * placeholder link.
 */

export type SocialLink = {
  label: string;
  /** Platform id, used to pick an icon. */
  id:
    | "x"
    | "instagram"
    | "linkedin"
    | "tiktok"
    | "discord"
    | "github"
    | "docs"
    | "email"
    | "rss";
  url: string | null;
  /** Shown next to the link where relevant, e.g. "@handle" */
  handle?: string;
};

export const siteConfig = {
  name: "Raymond Nicholas",
  shortName: "Raymond",
  identity: "Software Developer, Builder & Open Source Maintainer",
  tagline: "Creator and Maintainer of CrydenSync",

  /** Base URL of the deployed site. Update before going live. */
  url: "https://CONFIGURE_SITE_URL.example",

  description:
    "The personal site and workshop of Raymond Nicholas — a software developer building, maintaining, and writing about real projects, including CrydenSync.",

  /** Contact email. Left null until a real address is provided. */
  email: null as string | null,

  images: {
    profile: null as string | null,
    cover: null as string | null,
  },

  intro: [
    "I write software, mostly the parts other developers don't see: APIs, command line tools, the plumbing that makes an application actually work.",
    "Most of what I build starts as a small, personal itch. Some of it turns into something I keep maintaining for years. Some of it breaks in production, teaches me something, and gets rewritten or shelved. Both outcomes end up here.",
    "Right now most of my time goes into CrydenSync, an open source project I created and still maintain, along with a handful of smaller tools and experiments in the workshop below.",
  ],
} as const;

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/CONFIGURE_GITHUB" },
  { id: "x", label: "X", url: "https://x.com/CONFIGURE_X" },
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/CONFIGURE_LINKEDIN" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com/CONFIGURE_INSTAGRAM" },
  { id: "tiktok", label: "TikTok", url: "https://tiktok.com/@CONFIGURE_TIKTOK" },
  { id: "discord", label: "Discord", url: "https://discord.gg/CONFIGURE_DISCORD" },
];

/** Links specific to the CrydenSync project, shown alongside the personal socials. */
export const crydenSyncLinks: SocialLink[] = [
  { id: "github", label: "CrydenSync on GitHub", url: "https://github.com/CONFIGURE_CRYDENSYNC_GITHUB" },
  { id: "docs", label: "CrydenSync Documentation", url: "https://CONFIGURE_CRYDENSYNC_DOCS.example" },
];

export const contactLinks: SocialLink[] = [
  { id: "email", label: "Email", url: siteConfig.email },
  { id: "x", label: "X", url: socialLinks.find((s) => s.id === "x")?.url ?? null },
  { id: "linkedin", label: "LinkedIn", url: socialLinks.find((s) => s.id === "linkedin")?.url ?? null },
  { id: "github", label: "GitHub", url: socialLinks.find((s) => s.id === "github")?.url ?? null },
  { id: "discord", label: "Discord", url: socialLinks.find((s) => s.id === "discord")?.url ?? null },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "CrydenSync", href: "/crydensync" },
  { label: "Now", href: "/now" },
] as const;

export const footerLinks = {
  site: [
    { label: "Projects", href: "/projects" },
    { label: "Writing", href: "/writing" },
    { label: "Journal", href: "/posts" },
    { label: "Now", href: "/now" },
    { label: "Uses", href: "/uses" },
  ],
  crydensync: [
    { label: "Overview", href: "/crydensync" },
    { label: "GitHub", href: crydenSyncLinks[0].url ?? "#" },
    { label: "Documentation", href: crydenSyncLinks[1].url ?? "#" },
  ],
};
