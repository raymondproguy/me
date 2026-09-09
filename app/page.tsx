import Link from "next/link";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { Section, SectionHeading, Eyebrow, ButtonLink } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { JournalPostCard } from "@/components/journal/JournalPostCard";
import { WritingCard } from "@/components/writing/WritingCard";
import { JourneySection } from "@/components/journey/JourneySection";
import { getFeaturedProjects, getAllPosts, getFeaturedWriting } from "@/lib/content";
import { nowPage } from "@/data/now";
import { siteConfig } from "@/data/site.config";
import { crydenSyncComponents } from "@/data/crydensync";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects().slice(0, 4);
  const latestPosts = getAllPosts().slice(0, 3);
  const featuredWriting = getFeaturedWriting().slice(0, 3);

  return (
    <>
      <ProfileHeader />

      <Section className="pt-12 sm:pt-14">
        <div className="max-w-2xl space-y-5 text-[15px] leading-relaxed text-(--color-fg-muted) sm:text-base">
          {siteConfig.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border) pt-14">
        <Eyebrow>Right now</Eyebrow>
        <div className="grid gap-8 sm:grid-cols-2">
          <NowBlock title="Building" items={nowPage.building} />
          <NowBlock title="Learning" items={nowPage.learning} />
        </div>
        <p className="mt-6">
          <Link href="/now" className="text-sm text-(--color-accent) hover:underline">
            See the full now page →
          </Link>
        </p>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="Featured work"
          description="A few of the projects in the workshop, chosen because they represent different sides of how I build."
          action={
            <ButtonLink href="/projects" variant="secondary">
              View the workshop
            </ButtonLink>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="CrydenSync"
          description="The open source project I created and maintain. An engine, a CLI, an API, and the documentation that ties them together."
          action={
            <ButtonLink href="/crydensync" variant="secondary">
              Explore the ecosystem
            </ButtonLink>
          }
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {crydenSyncComponents.slice(0, 3).map((c) => (
            <div key={c.name} className="rounded-lg border border-(--color-border) p-4">
              <p className="text-xs tracking-wide text-(--color-fg-faint) uppercase">{c.kind}</p>
              <p className="mt-1.5 text-(--color-fg)">{c.name}</p>
              <p className="mt-1.5 text-sm text-(--color-fg-muted)">{c.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="CrydenSync Journal"
          description="Short, unpolished updates from actually building CrydenSync."
          action={
            <ButtonLink href="/posts" variant="secondary">
              Read the journal
            </ButtonLink>
          }
        />
        <div>
          {latestPosts.map((post) => (
            <JournalPostCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading
          title="Selected writing"
          description="Longer, more considered notes on development, lessons, and the projects above."
          action={
            <ButtonLink href="/writing" variant="secondary">
              All writing
            </ButtonLink>
          }
        />
        <div>
          {featuredWriting.map((article) => (
            <WritingCard key={article.slug} article={article} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <SectionHeading title="The journey" description="Not a highlight reel. What building things has actually looked like." />
        <JourneySection />
      </Section>
    </>
  );
}

function NowBlock({ title, items }: { title: string; items: readonly { title: string; detail: string }[] }) {
  return (
    <div>
      <h3 className="font-(family-name:--font-serif) text-lg text-(--color-fg)">{title}</h3>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm text-(--color-fg)">{item.title}</p>
            <p className="mt-0.5 text-sm text-(--color-fg-muted)">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
