import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getAllProjects } from "@/lib/content";
import type { ProjectCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Workshop",
  description: "Projects Raymond Nicholas has built, is building, or has archived, organized by what they're for.",
};

const categoryOrder: ProjectCategory[] = [
  "Open Source",
  "Developer Tools",
  "APIs",
  "Web Applications",
  "Experiments",
  "Other",
];

export default function ProjectsPage() {
  const allProjects = getAllProjects();
  const featured = allProjects.filter((p) => p.featured);

  const byCategory = categoryOrder
    .map((category) => ({
      category,
      projects: allProjects.filter((p) => p.category === category),
    }))
    .filter((group) => group.projects.length > 0);

  return (
    <Section className="pt-14">
      <Eyebrow>Workshop</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Projects</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        Organized by what each project is for, not by how advanced it is. Some of these are actively maintained.
        Some are paused, archived, or purely experimental, and are labeled that way.
      </p>

      {featured.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">Featured</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}

      {byCategory.map((group) => (
        <div key={group.category} className="mt-14">
          <h2 className="mb-5 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
            {group.category}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {group.projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
