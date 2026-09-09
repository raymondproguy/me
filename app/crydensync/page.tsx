import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, StatusDot, ButtonLink } from "@/components/ui/primitives";
import { Placeholder } from "@/components/ui/Placeholder";
import { JournalPostCard } from "@/components/journal/JournalPostCard";
import { crydenSyncComponents } from "@/data/crydensync";
import { crydenSyncLinks } from "@/data/site.config";
import { getProjectBySlug, getAllPosts } from "@/lib/content";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const metadata: Metadata = {
  title: "CrydenSync",
  description: "CrydenSync is an open source synchronization ecosystem created and maintained by Raymond Nicholas.",
};

export default function CrydenSyncPage() {
  const project = getProjectBySlug("crydensync");
  const posts = getAllPosts()
    .filter((p) => p.project === "CrydenSync")
    .slice(0, 3);

  return (
    <>
      <Section className="pt-14">
        <Eyebrow>Open Source</Eyebrow>
        <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">CrydenSync</h1>
        <p className="mt-3 max-w-xl text-(--color-fg-muted)">
          An open source synchronization ecosystem I created and continue to maintain: an engine, a CLI, an API
          layer, a demo app, and the documentation connecting them.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {crydenSyncLinks.map((l) => (
            <Link
              key={l.id}
              href={l.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <SocialIcon id={l.id} className="h-4 w-4" />
              {l.label}
            </Link>
          ))}
          {project && (
            <ButtonLink href="/projects/crydensync" variant="ghost">
              Full case study →
            </ButtonLink>
          )}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
          The ecosystem
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {crydenSyncComponents.map((c) => (
            <div key={c.name} className="rounded-lg border border-(--color-border) p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs tracking-wide text-(--color-fg-faint) uppercase">{c.kind}</p>
                  <h3 className="mt-1 text-(--color-fg)">{c.name}</h3>
                </div>
                <StatusDot status={c.status} />
              </div>
              <p className="mt-2.5 text-sm text-(--color-fg-muted)">{c.description}</p>
              {c.url ? (
                <Link href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-(--color-accent) hover:underline">
                  View →
                </Link>
              ) : (
                <p className="mt-3 text-xs text-(--color-fg-faint)">Not public yet</p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
          Screenshots
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Placeholder alt="CrydenSync engine dashboard" kind="project" className="aspect-16/9" />
          <Placeholder alt="CrydenSync CLI in a terminal" kind="project" className="aspect-16/9" />
          <Placeholder alt="CrydenSync demo app" kind="project" className="aspect-16/9" />
        </div>
      </Section>

      {posts.length > 0 && (
        <Section className="border-t border-(--color-border)">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
              Latest from the journal
            </h2>
            <Link href="/posts" className="text-sm text-(--color-accent) hover:underline">
              View all →
            </Link>
          </div>
          <div className="max-w-2xl">
            {posts.map((post) => (
              <JournalPostCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
