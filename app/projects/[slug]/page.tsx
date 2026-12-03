import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { Container } from "@/components/ui/primitives";
import { StatusDot, Tag } from "@/components/ui/primitives";
import Image from "next/image";
import { Terminal } from "@/components/ui/Terminal";
import { projectDemos } from "@/data/demos";
import { MarkdownContent } from "@/components/MarkdownContent";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    openGraph: { title: project.name, description: project.description },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="pb-20">
      {project.screenshot && (
        <div className="relative h-56 w-full border-b border-(--color-border) sm:h-72">
          <Image
            src={project.screenshot}
            alt={`${project.name} screenshot`}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </div>
      )}

      <Container className="pt-12">
        <Link href="/projects" className="text-sm text-(--color-fg-muted) hover:text-(--color-fg)">
          ← Projects
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">{project.name}</h1>
          <StatusDot status={project.status} />
        </div>

        <p className="mt-3 max-w-xl text-(--color-fg-muted)">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <dl className="mt-6 grid max-w-md grid-cols-2 gap-y-3 text-sm">
          <dt className="text-(--color-fg-faint)">Role</dt>
          <dd className="text-(--color-fg-muted)">{project.role}</dd>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              Source code
            </Link>
          )}
          {project.live && (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              Live
            </Link>
          )}
          {project.docs && (
            <Link
              href={project.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              Documentation
            </Link>
          )}
        </div>

        {projectDemos[project.slug] && (
          <div className="mt-10 max-w-2xl">
            <Terminal demo={projectDemos[project.slug]} />
          </div>
        )}

        <div className="mt-12 max-w-2xl">
          <MarkdownContent source={project.content} />
        </div>
      </Container>
    </article>
  );
}
