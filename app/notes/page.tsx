import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { NoteCard } from "@/components/notes/NoteCard";
import { getAllNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short, plain notes on how CrydenSync works. The source of truth is github.com/crydensync.",
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <Section className="pt-8 sm:pt-10">
      <Eyebrow>Notes</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">CrydenSync notes</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        Short reference notes on how each part works and why it is built that way. If a note and the code disagree,
        the code on{" "}
        <a
          href="https://github.com/crydensync"
          target="_blank"
          rel="noopener noreferrer"
          className="text-(--color-accent) hover:underline"
        >
          github.com/crydensync
        </a>{" "}
        is right.
      </p>

      <div className="mt-8 max-w-2xl">
        {notes.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </div>
    </Section>
  );
}
