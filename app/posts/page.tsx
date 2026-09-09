import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { JournalPostCard } from "@/components/journal/JournalPostCard";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "CrydenSync Journal",
  description: "A running feed documenting the development of CrydenSync, post by post.",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <Section className="pt-14">
      <Eyebrow>CrydenSync Journal</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Journal</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        A running feed documenting the actual, ongoing development of CrydenSync. Releases, rewrites, and the
        occasional dead end.
      </p>

      <div className="mt-10 max-w-2xl">
        {posts.map((post) => (
          <JournalPostCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}
