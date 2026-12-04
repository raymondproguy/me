import Link from "next/link";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { Section, SectionHeading, ButtonLink } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { NoteCard } from "@/components/notes/NoteCard";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { getFeaturedProjects, getAllNotes } from "@/lib/content";
import { siteConfig, socialLinks, crydenSyncLinks } from "@/data/site.config";
import { principles } from "@/data/crydensync";

const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Go", "TypeScript", "JavaScript", "SQL"] },
  {
    label: "Authentication and security",
    items: [
      "JWT and rotating refresh tokens",
      "Sessions",
      "TOTP and passkeys (WebAuthn)",
      "Magic links and OAuth",
      "bcrypt and Argon2id",
      "Lockout and rate limiting",
      "Audit logging",
    ],
  },
  {
    label: "APIs",
    items: ["Versioned REST", "Consistent error codes", "CORS", "API keys for service-to-service auth", "Webhooks"],
  },
  { label: "Databases", items: ["PostgreSQL", "SQLite", "MongoDB", "Schema migrations", "Storage interfaces"] },
  {
    label: "Architecture and tooling",
    items: ["Interface-driven design", "Go command-line tools", "SDK design", "Automated and integration tests", "CI smoke tests"],
  },
  { label: "Systems and deployment", items: ["Linux", "Docker", "Vercel", "Railway", "pxxl.app", "Git and GitHub"] },
];

export default function HomePage() {
  const featured = getFeaturedProjects().slice(0, 4);
  const notes = getAllNotes().slice(0, 4);

  return (
    <>
      <ProfileHeader />

      <Section className="py-8 sm:py-10">
        <div className="max-w-2xl space-y-5 text-[15px] leading-relaxed text-(--color-fg-muted) sm:text-base">
          {siteConfig.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="Featured work"
          description="The CrydenSync ecosystem, built in the open."
          action={
            <ButtonLink href="/projects" variant="secondary">
              All projects
            </ButtonLink>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="How CrydenSync is built"
          description="Three rules shared by every part of the ecosystem."
          action={
            <ButtonLink href="/crydensync" variant="secondary">
              Explore CrydenSync
            </ButtonLink>
          }
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="rounded-lg border border-(--color-border) p-5">
              <p className="font-(family-name:--font-mono) text-xs text-(--color-accent)">0{i + 1}</p>
              <h3 className="mt-2 text-(--color-fg)">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-(--color-fg-muted)">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="Backend skills"
          description="What I have practised building CrydenSync, and what I bring to a backend internship."
        />
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.label}>
              <dt className="text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
                {group.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-(--color-fg-muted)">{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="Notes"
          description="Short, plain notes on how CrydenSync works. The source of truth is the code on GitHub."
          action={
            <ButtonLink href="/notes" variant="secondary">
              All notes
            </ButtonLink>
          }
        />
        <div>
          {notes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      </Section>

      <Section id="contact" className="border-t border-(--color-border)">
        <SectionHeading
          title="Contact"
          description="Open to backend internships and to talking about CrydenSync."
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          <ContactRow href={`mailto:${siteConfig.email}`} id="email" label="Email" value={siteConfig.email} />
          {socialLinks
            .filter((l) => l.url)
            .map((l) => (
              <ContactRow key={l.id} href={l.url!} id={l.id} label={l.label} value={l.handle ?? "Profile"} external />
            ))}
          <ContactRow
            href={crydenSyncLinks[1].url!}
            id="docs"
            label="CrydenSync docs"
            value="crydensync-docs.vercel.app"
            external
          />
        </ul>
        <p className="mt-6 text-sm text-(--color-fg-faint)">
          Based in {siteConfig.location}.{" "}
          <Link href="/projects" className="text-(--color-accent) hover:underline">
            See the projects
          </Link>
        </p>
      </Section>
    </>
  );
}

function ContactRow({
  href,
  id,
  label,
  value,
  external,
}: {
  href: string;
  id: "email" | "github" | "linkedin" | "docs" | "rss" | "x" | "instagram" | "tiktok" | "discord";
  label: string;
  value: string;
  external?: boolean;
}) {
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <li>
      <Link
        href={href}
        {...props}
        className="flex items-center gap-4 rounded-lg border border-(--color-border) p-4 transition-colors hover:border-(--color-border-strong)"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-(--color-bg-raised-2) text-(--color-fg-muted)">
          <SocialIcon id={id} className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-(--color-fg-faint)">{label}</span>
          <span className="block truncate text-sm text-(--color-fg)">{value}</span>
        </span>
      </Link>
    </li>
  );
}
