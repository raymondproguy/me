/**
 * Central site configuration: identity, links and contact details.
 * Every value here is real. A link set to `null` is hidden from the UI.
 */

export type SocialLink = {
  label: string;
  /** Platform id, used to pick an icon. */
  id: "linkedin" | "github" | "docs" | "email" | "rss" | "x" | "instagram" | "tiktok" | "discord";
  url: string | null;
  handle?: string;
};

export const siteConfig = {
  name: "Raymond Nicholas",
  shortName: "Raymond",
  nickname: "raymondproguy",
  identity: "Backend Developer",
  role: "Founder and Lead Developer, CrydenSync",
  tagline: "Open-source, vendor-free identity and authentication infrastructure",
  location: "Otukpo, Benue State, Nigeria",
  status: "Open to backend software engineering internships",

  /**
   * Base URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in your host's
   * environment once you have a domain; Vercel's production URL is used otherwise.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  description:
    "Raymond Nicholas is a backend developer from Nigeria and the founder of CrydenSync, an open-source, vendor-free identity and authentication ecosystem.",

  email: "raymondproguy@gmail.com",

  intro: [
    "I build backend systems, mostly the parts users never see: authentication, sessions, APIs and the command-line tools that operate them.",
    "I am the founder and lead developer of CrydenSync, an open-source identity and authentication ecosystem you host yourself. It has a Go engine, an HTTP API, a JavaScript/TypeScript SDK, an admin CLI, a demo app and documentation, with a Python SDK and a graphical admin in progress.",
    "I am a student at Benue State Polytechnic and in the learn2earn.ng and talentnation.ai bootcamp, and I am applying for a backend developer internship.",
  ],
} as const;

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/raymondproguy", handle: "raymondproguy" },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/raymond-nicholas-70b166454",
  },
];

/** Links specific to the CrydenSync project. */
export const crydenSyncLinks: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/crydensync" },
  { id: "docs", label: "Documentation", url: "https://crydensync-docs.vercel.app" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "CrydenSync", href: "/crydensync" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/#contact" },
] as const;

export const footerLinks = {
  site: [
    { label: "Projects", href: "/projects" },
    { label: "Notes", href: "/notes" },
    { label: "Contact", href: "/#contact" },
  ],
  crydensync: [
    { label: "Overview", href: "/crydensync" },
    { label: "GitHub", href: crydenSyncLinks[0].url ?? "#" },
    { label: "Documentation", href: crydenSyncLinks[1].url ?? "#" },
  ],
};
