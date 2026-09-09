"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { WritingCard } from "@/components/writing/WritingCard";
import type { WritingArticle, WritingCategory } from "@/lib/types";

export function WritingIndexClient({ articles }: { articles: WritingArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<WritingCategory | "All">("All");

  const categories = useMemo(
    () => Array.from(new Set(articles.map((a) => a.category))) as WritingCategory[],
    [articles]
  );

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesCategory = category === "All" || a.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, query, category]);

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search writing..."
          aria-label="Search writing"
          className="w-full rounded-md border border-(--color-border) bg-(--color-bg-raised) px-3.5 py-2 text-sm text-(--color-fg) outline-none placeholder:text-(--color-fg-faint) focus:border-(--color-border-strong) sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-1.5">
          <FilterChip active={category === "All"} onClick={() => setCategory("All")}>
            All
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-(--color-fg-faint)">No articles match that search.</p>
        ) : (
          filtered.map((article) => <WritingCard key={article.slug} article={article} />)
        )}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "rounded-full border px-3 py-1.5 text-xs transition-colors",
        active
          ? "border-(--color-accent) text-(--color-accent)"
          : "border-(--color-border) text-(--color-fg-muted) hover:border-(--color-border-strong)"
      )}
    >
      {children}
    </button>
  );
}
