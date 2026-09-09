import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";
import { StatusDot, Tag } from "@/components/ui/primitives";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-(--color-border) bg-(--color-bg-raised)/40 transition-colors duration-150 hover:border-(--color-border-strong)"
    >
      <Placeholder
        src={project.screenshot}
        alt={`${project.name} screenshot`}
        kind="project"
        rounded="rounded-none"
        className="aspect-16/9 w-full"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-(family-name:--font-serif) text-lg text-(--color-fg) transition-colors group-hover:text-(--color-accent)">
            {project.name}
          </h3>
          <StatusDot status={project.status} />
        </div>
        <p className="text-sm leading-relaxed text-(--color-fg-muted)">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
