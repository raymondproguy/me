export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <div className="h-8 w-40 animate-pulse rounded bg-(--color-bg-raised)" />
      <div className="mt-4 h-4 w-72 animate-pulse rounded bg-(--color-bg-raised)" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-lg border border-(--color-border) bg-(--color-bg-raised)/40" />
        ))}
      </div>
    </div>
  );
}
