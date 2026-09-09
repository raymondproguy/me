import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getAdjacentPosts, getRelatedPosts } from "@/lib/content";
import { Container } from "@/components/ui/primitives";
import { Placeholder } from "@/components/ui/Placeholder";
import { MarkdownContent } from "@/components/MarkdownContent";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/data/site.config";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(slug);
  const related = getRelatedPosts(slug);

  return (
    <article className="pb-20 pt-14">
      <Container className="max-w-2xl">
        <Link href="/posts" className="text-sm text-(--color-fg-muted) hover:text-(--color-fg)">
          ← Journal
        </Link>

        <div className="mt-6 flex gap-3.5">
          <Placeholder
            src={siteConfig.images.profile}
            alt={post.author}
            kind="profile"
            rounded="rounded-full"
            className="h-11 w-11 shrink-0"
          />
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-medium text-(--color-fg)">{post.author}</span>
              <span className="text-sm text-(--color-fg-faint)">Creator of CrydenSync</span>
            </div>
            <time className="text-sm text-(--color-fg-faint)" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
          </div>
        </div>

        <h1 className="mt-6 font-(family-name:--font-serif) text-2xl text-(--color-fg) sm:text-3xl">
          {post.title}
        </h1>

        {post.image && (
          <div className="mt-6">
            <Placeholder src={post.image} alt={post.title} kind="post" className="aspect-16/9 w-full" />
          </div>
        )}

        <div className="mt-8">
          <MarkdownContent source={post.content} />
        </div>

        <div className="mt-6 flex items-center justify-between">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-x-2.5 gap-y-1">
              {post.tags.map((tag) => (
                <span key={tag} className="text-sm text-(--color-accent)">
                  #{tag}
                </span>
              ))}
            </div>
          )}
          <CopyLinkButton />
        </div>

        {(prev || next) && (
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-(--color-border) pt-6">
            <div>
              {next && (
                <Link href={`/posts/${next.slug}`} className="group block">
                  <p className="text-xs text-(--color-fg-faint)">Newer</p>
                  <p className="mt-1 text-sm text-(--color-fg) group-hover:text-(--color-accent)">{next.title}</p>
                </Link>
              )}
            </div>
            <div className="text-right">
              {prev && (
                <Link href={`/posts/${prev.slug}`} className="group block">
                  <p className="text-xs text-(--color-fg-faint)">Older</p>
                  <p className="mt-1 text-sm text-(--color-fg) group-hover:text-(--color-accent)">{prev.title}</p>
                </Link>
              )}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-10 border-t border-(--color-border) pt-8">
            <h2 className="text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
              Related posts
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/posts/${r.slug}`} className="text-(--color-fg) hover:text-(--color-accent)">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </article>
  );
}
