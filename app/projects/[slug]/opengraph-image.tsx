import { getProjectBySlug } from "@/lib/content";
import { renderArticleOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return renderArticleOgImage({
    eyebrow: project?.category ?? "Projects",
    title: project?.name ?? "Project",
    subtitle: project?.description,
  });
}
