import { getPostBySlug } from "@/lib/content";
import { renderArticleOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return renderArticleOgImage({
    eyebrow: "CrydenSync Journal",
    title: post?.title ?? "Journal",
    subtitle: post?.excerpt,
  });
}
