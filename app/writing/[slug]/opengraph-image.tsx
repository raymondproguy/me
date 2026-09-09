import { getWritingBySlug } from "@/lib/content";
import { renderArticleOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getWritingBySlug(slug);
  return renderArticleOgImage({
    eyebrow: article?.category ?? "Writing",
    title: article?.title ?? "Writing",
    subtitle: article?.excerpt,
  });
}
