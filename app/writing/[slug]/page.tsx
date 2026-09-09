import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllWriting, getWritingBySlug, getRelatedWriting } from "@/lib/content";
import { Container, Tag } from "@/components/ui/primitives";
import { MarkdownContent } from "@/components/MarkdownContent";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/data/site.config";

export function generateStaticParams() {
  return getAllWriting().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getWritingBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function WritingArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getWritingBySlug(slug);
  if (!article) notFound();

  const related = getRelatedWriting(slug);

  return (
    <article className="pb-20 pt-14">
      <Container className="max-w-3xl">
        <Link href="/writing" className="text-sm text-(--color-fg-muted) hover:text-(--color-fg)">
          ← Writing
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-(--color-fg-faint)">
          <Tag>{article.category}</Tag>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span>·</span>
          <span>{article.readingTime}</span>
        </div>

        <h1 className="mt-3 font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-(--color-fg-muted)">By {siteConfig.name}</p>
          <CopyLinkButton />
        </div>

        <div className="mt-10">
          <MarkdownContent source={article.content} />
        </div>

        {article.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-1.5">
            {article.tags.map((t) => (
              <Tag key={t}>#{t}</Tag>
            ))}
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16 border-t border-(--color-border) pt-8">
            <h2 className="text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
              Related writing
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/writing/${r.slug}`} className="text-(--color-fg) hover:text-(--color-accent)">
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
