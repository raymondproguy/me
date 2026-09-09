import Link from "next/link";
import { formatDate } from "@/lib/format";
import { Tag } from "@/components/ui/primitives";
import type { WritingArticle } from "@/lib/types";

export function WritingCard({ article }: { article: WritingArticle }) {
  return (
    <Link
      href={`/writing/${article.slug}`}
      className="group flex flex-col gap-2 border-b border-(--color-border) py-7 first:pt-0"
    >
      <div className="flex flex-wrap items-center gap-2.5 text-xs text-(--color-fg-faint)">
        <Tag>{article.category}</Tag>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span>·</span>
        <span>{article.readingTime}</span>
      </div>
      <h3 className="font-(family-name:--font-serif) text-xl text-(--color-fg) transition-colors group-hover:text-(--color-accent) sm:text-2xl">
        {article.title}
      </h3>
      <p className="max-w-2xl text-(--color-fg-muted)">{article.excerpt}</p>
    </Link>
  );
}
