import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { getAllWriting } from "@/lib/content";
import { WritingIndexClient } from "./WritingIndexClient";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical articles, development notes, and lessons from Raymond Nicholas.",
};

export default function WritingPage() {
  const articles = getAllWriting();
  return (
    <Section className="pt-14">
      <Eyebrow>Writing</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Writing</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        Longer, more considered notes: development, lessons, open source, and writeups of specific projects.
      </p>
      <WritingIndexClient articles={articles} />
    </Section>
  );
}
