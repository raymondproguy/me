import Link from "next/link";
import type { Note } from "@/lib/types";

export function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group flex items-start justify-between gap-4 border-b border-(--color-border) py-5 first:pt-0"
    >
      <div>
        <h3 className="text-(--color-fg) transition-colors group-hover:text-(--color-accent)">{note.title}</h3>
        <p className="mt-1 max-w-xl text-sm text-(--color-fg-muted)">{note.excerpt}</p>
      </div>
      <span className="shrink-0 pt-0.5 text-xs text-(--color-fg-faint)">{note.readingTime}</span>
    </Link>
  );
}
