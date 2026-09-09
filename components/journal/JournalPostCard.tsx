import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/data/site.config";
import type { Post } from "@/lib/types";

export function JournalPostCard({ post }: { post: Post }) {
  return (
    <article className="border-b border-(--color-border) py-6 first:pt-0 last:border-b-0">
      <div className="flex gap-3.5">
        <Placeholder
          src={siteConfig.images.profile}
          alt={post.author}
          kind="profile"
          rounded="rounded-full"
          className="h-11 w-11 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-medium text-(--color-fg)">{post.author}</span>
            <span className="text-sm text-(--color-fg-faint)">Creator of CrydenSync</span>
            <span className="text-sm text-(--color-fg-faint)">·</span>
            <time className="text-sm text-(--color-fg-faint)" dateTime={post.date}>
              {formatDate(post.date, "short")}
            </time>
          </div>

          <Link href={`/posts/${post.slug}`} className="mt-2 block">
            <h3 className="text-[15px] font-medium text-(--color-fg)">{post.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-(--color-fg-muted)">{post.excerpt}</p>
          </Link>

          {post.image && (
            <Link href={`/posts/${post.slug}`} className="mt-3 block">
              <Placeholder src={post.image} alt={post.title} kind="post" className="aspect-16/9 w-full" />
            </Link>
          )}
          {!post.image && (
            <Link href={`/posts/${post.slug}`} className="mt-3 hidden sm:block">
              <Placeholder alt={post.title} kind="post" className="aspect-16/9 w-full max-w-md" />
            </Link>
          )}

          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1">
              {post.tags.map((tag) => (
                <span key={tag} className="text-sm text-(--color-accent)">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
