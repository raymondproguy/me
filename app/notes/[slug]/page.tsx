import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNotes, getNoteBySlug, getAdjacentNotes } from "@/lib/content";
import { Container, Tag } from "@/components/ui/primitives";
import { MarkdownContent } from "@/components/MarkdownContent";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";

export function generateStaticParams() {
  return getAllNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.excerpt,
    openGraph: { title: note.title, description: note.excerpt, type: "article" },
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const { prev, next } = getAdjacentNotes(slug);

  return (
    <article className="pb-20 pt-14">
      <Container className="max-w-3xl">
        <Link href="/notes" className="text-sm text-(--color-fg-muted) hover:text-(--color-fg)">
          ← Notes
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-(--color-fg-faint)">
          <Tag>{note.category}</Tag>
          <span>{note.readingTime}</span>
        </div>

        <h1 className="mt-3 font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">{note.title}</h1>

        <div className="mt-4 flex justify-end">
          <CopyLinkButton />
        </div>

        <div className="mt-6">
          <MarkdownContent source={note.content} />
        </div>

        <nav
          className="mt-16 grid gap-4 border-t border-(--color-border) pt-8 sm:grid-cols-2"
          aria-label="More notes"
        >
          {prev ? (
            <Link href={`/notes/${prev.slug}`} className="group">
              <span className="text-xs text-(--color-fg-faint)">Previous</span>
              <span className="mt-1 block text-(--color-fg) group-hover:text-(--color-accent)">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/notes/${next.slug}`} className="group sm:text-right">
              <span className="text-xs text-(--color-fg-faint)">Next</span>
              <span className="mt-1 block text-(--color-fg) group-hover:text-(--color-accent)">{next.title}</span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
