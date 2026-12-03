import { getNoteBySlug } from "@/lib/content";
import { renderArticleOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  return renderArticleOgImage({
    eyebrow: note?.category ?? "Notes",
    title: note?.title ?? "Notes",
    subtitle: note?.excerpt,
  });
}
